@php
    $headingTag = 'h' . min($depth, 6);
    $articleHeadingTag = 'h' . min($depth + 1, 6);
    
    // Format Title
    $lower = mb_strtolower($node->title, 'UTF-8');
    $parts = explode(' : ', $lower);
    if (count($parts) > 1) {
        $prefix = mb_convert_case(trim($parts[0]), MB_CASE_TITLE, "UTF-8");
        $content = mb_convert_case(trim(implode(' : ', array_slice($parts, 1))), MB_CASE_TITLE, "UTF-8");
        $displayTitle = $prefix . ' : ' . $content;
    } else {
        $displayTitle = mb_convert_case($lower, MB_CASE_TITLE, "UTF-8");
    }
@endphp

<div class="node-container">
    <{{ $headingTag }}>{{ $displayTitle }}</{{ $headingTag }}>
    
    @if($node->articles && $node->articles->count() > 0)
        @foreach($node->articles as $article)
            <div class="article-title">Article {{ $article->number }}</div>
            <div class="article-content">
                {!! \Illuminate\Support\Str::markdown($article->content ?? '') !!}
            </div>
        @endforeach
    @endif

    @if(!empty($node->children))
        @foreach($node->children as $child)
            @include('exports.partials.node', ['node' => $child, 'depth' => $depth + 1])
        @endforeach
    @endif
</div>
