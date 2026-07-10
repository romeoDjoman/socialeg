<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\DomainController;
use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\ExpertController;
use App\Http\Controllers\Api\LegalDocumentController;
use App\Http\Controllers\Api\DocumentNodeController;
use App\Http\Controllers\Api\LegalArticleController;
use App\Http\Controllers\Api\AuthController;

// Routes Publiques Auth
Route::post('/auth/local', [AuthController::class, 'login']);
Route::post('/auth/local/register', [AuthController::class, 'register']);
Route::post('/auth/send-email-confirmation', [AuthController::class, 'sendEmailConfirmation']);
Route::post('/auth/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/auth/reset-password', [AuthController::class, 'resetPassword']);

// Routes Protégées
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return clone $request->user();
    });

    Route::post('/fcm-token', [\App\Http\Controllers\Api\UserController::class, 'updateFcmToken']);

    Route::post('/logout', [AuthController::class, 'logout']);
    
    // User profile
    Route::get('/users/me', [AuthController::class, 'me']);
    Route::put('/users/me', [AuthController::class, 'me']);
    Route::post('/users/me', [AuthController::class, 'me']); // Just in case Strapi uses POST
    Route::delete('/users/me', [AuthController::class, 'deleteAccount']);
    
    Route::post('/auth/change-password', [AuthController::class, 'changePassword']);
    Route::post('/upload', [AuthController::class, 'uploadAvatar']);
    
    // Stripe Subscription
    Route::post('/subscription/checkout', [\App\Http\Controllers\Api\SubscriptionController::class, 'createCheckoutSession']);
});

// Stripe Webhook (Public)
Route::post('/stripe/webhook', [\App\Http\Controllers\Api\SubscriptionController::class, 'webhook']);

// Routes Publiques
Route::get('/domains', [DomainController::class, 'index']);
Route::get('/domains/{domain}', [DomainController::class, 'show']);

Route::get('/news', [NewsController::class, 'index']);
Route::get('/news/{news}', [NewsController::class, 'show']);

// Settings (Public)
Route::get('/settings', [\App\Http\Controllers\Api\SettingController::class, 'index']);

Route::get('/experts', [ExpertController::class, 'index']);
Route::get('/experts/{expert}', [ExpertController::class, 'show']);

Route::get('/legal-documents', [LegalDocumentController::class, 'index']);
Route::get('/legal-documents/{legalDocument}', [LegalDocumentController::class, 'show']);
Route::get('/legal-documents/{id}/export/pdf', [\App\Http\Controllers\Api\ExportController::class, 'exportPdf'])->middleware('auth:sanctum');
Route::get('/legal-documents/{id}/export/docx', [\App\Http\Controllers\Api\ExportController::class, 'exportDocx'])->middleware('auth:sanctum');

Route::get('/document-nodes', [DocumentNodeController::class, 'index']);
Route::get('/document-nodes/{documentNode}', [DocumentNodeController::class, 'show']);

Route::get('/legal-articles', [LegalArticleController::class, 'index']);
Route::get('/legal-articles/{legalArticle}', [LegalArticleController::class, 'show']);

Route::get('/analyses', [App\Http\Controllers\Api\AnalysisController::class, 'index']);
Route::get('/analyses/{analysis}', [App\Http\Controllers\Api\AnalysisController::class, 'show']);
Route::get('/magazines', [App\Http\Controllers\Api\MagazineController::class, 'index']);
Route::get('/resources', [App\Http\Controllers\Api\ResourceController::class, 'index']);
Route::get('/resources/{resource}', [App\Http\Controllers\Api\ResourceController::class, 'show']);
