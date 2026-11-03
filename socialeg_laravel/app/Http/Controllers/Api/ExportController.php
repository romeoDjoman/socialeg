<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\LegalDocument;
use App\Models\DocumentNode;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;
use PhpOffice\PhpWord\PhpWord;
use PhpOffice\PhpWord\IOFactory;
use Illuminate\Support\Str;
use PhpOffice\PhpWord\Shared\Html;

class ExportController extends Controller
{
    private function getDocumentTree($documentId)
    {
        $document = LegalDocument::findOrFail($documentId);
        
        $nodes = DocumentNode::with(['articles' => function($q) {
            $q->orderBy('id'); // ID reflects the insertion order
        }])
        ->where('legal_document_id', $documentId)
        ->orderBy('order_index', 'asc')
        ->get();

        // Build tree
        $tree = [];
        $nodeMap = [];

        foreach ($nodes as $node) {
            $node->children = [];
            $nodeMap[$node->id] = $node;
        }

        foreach ($nodes as $node) {
            if ($node->parent_id && isset($nodeMap[$node->parent_id])) {
                $nodeMap[$node->parent_id]->children[] = $node;
            } else {
                $tree[] = $node;
            }
        }

        return ['document' => $document, 'tree' => $tree];
    }

    public function exportPdf(Request $request, $id)
    {
        $user = $request->user();
        if (!$user || !$user->isPremium()) {
            return response()->json([
                'error' => 'Abonnement requis',
                'message' => 'L\'export PDF officiel est réservé exclusivement aux abonnés Socialeg Pro.'
            ], 403);
        }

        $data = $this->getDocumentTree($id);
        
        $pdf = Pdf::loadView('exports.legal_document_pdf', $data);
        
        return $pdf->download(Str::slug($data['document']->title) . '.pdf');
    }

    public function exportDocx(Request $request, $id)
    {
        $user = $request->user();
        if (!$user || !$user->isPremium()) {
            return response()->json([
                'error' => 'Abonnement requis',
                'message' => 'L\'export Word officiel est réservé exclusivement aux abonnés Socialeg Pro.'
            ], 403);
        }

        $data = $this->getDocumentTree($id);
        $document = $data['document'];
        $tree = $data['tree'];

        $phpWord = new PhpWord();
        $section = $phpWord->addSection();

        $section->addTitle($document->title, 1);
        if ($document->promulgation_date) {
            $section->addText("Promulgué le : " . $document->promulgation_date->format('d/m/Y'), ['italic' => true]);
        }
        $section->addTextBreak(2);

        $this->addNodesToWord($section, $tree, 2);

        $tempFile = tempnam(sys_get_temp_dir(), 'docx');
        $objWriter = IOFactory::createWriter($phpWord, 'Word2007');
        $objWriter->save($tempFile);

        return response()->download($tempFile, Str::slug($document->title) . '.docx')->deleteFileAfterSend(true);
    }

    private function addNodesToWord($section, $nodes, $depth)
    {
        foreach ($nodes as $node) {
            $section->addTitle($this->formatTitle($node->title), min($depth, 6));
            
            if ($node->articles && $node->articles->count() > 0) {
                foreach ($node->articles as $article) {
                    $section->addTitle("Article " . $article->number, min($depth + 1, 6));
                    
                    // Markdown to HTML
                    $html = Str::markdown($article->content ?? '');
                    
                    // Add HTML to PhpWord section
                    Html::addHtml($section, $html, false, false);
                    
                    $section->addTextBreak(1);
                }
            }

            if (!empty($node->children)) {
                $this->addNodesToWord($section, $node->children, $depth + 1);
            }
        }
    }

    private function formatTitle($title) {
        $lower = mb_strtolower($title, 'UTF-8');
        $parts = explode(' : ', $lower);
        if (count($parts) > 1) {
            $prefix = mb_convert_case(trim($parts[0]), MB_CASE_TITLE, "UTF-8");
            $content = mb_convert_case(trim(implode(' : ', array_slice($parts, 1))), MB_CASE_TITLE, "UTF-8");
            return $prefix . ' : ' . $content;
        }
        return mb_convert_case($lower, MB_CASE_TITLE, "UTF-8");
    }
}
