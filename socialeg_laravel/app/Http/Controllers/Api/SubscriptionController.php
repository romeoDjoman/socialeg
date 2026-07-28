<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Stripe\Stripe;
use Stripe\Checkout\Session;
use Stripe\Webhook;
use Stripe\Exception\SignatureVerificationException;
use App\Models\User;

class SubscriptionController extends Controller
{
    public function createCheckoutSession(Request $request)
    {
        $user = $request->user();

        Stripe::setApiKey(env('STRIPE_SECRET'));

        try {
            $session = Session::create([
                'payment_method_types' => ['card'],
                'line_items' => [[
                    'price' => env('STRIPE_PREMIUM_PRICE_ID', 'price_12345'), // Configured in .env
                    'quantity' => 1,
                ]],
                'mode' => 'subscription',
                'success_url' => env('FRONTEND_URL', 'https://socialeg-a5e0d.web.app').'/payment-success?session_id={CHECKOUT_SESSION_ID}',
                'cancel_url' => env('FRONTEND_URL', 'https://socialeg-a5e0d.web.app').'/payment-cancel',
                'client_reference_id' => $user->id,
                'customer_email' => $user->email,
            ]);

            return response()->json(['url' => $session->url]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function webhook(Request $request)
    {
        Stripe::setApiKey(env('STRIPE_SECRET'));
        
        $payload = $request->getContent();
        $sig_header = $request->header('Stripe-Signature');
        $endpoint_secret = env('STRIPE_WEBHOOK_SECRET');

        $event = null;

        try {
            $event = Webhook::constructEvent(
                $payload, $sig_header, $endpoint_secret
            );
        } catch(\UnexpectedValueException $e) {
            \Log::error('Stripe Webhook Error: Invalid payload');
            return response()->json(['error' => 'Invalid payload'], 400);
        } catch(SignatureVerificationException $e) {
            \Log::error('Stripe Webhook Error: Invalid signature');
            return response()->json(['error' => 'Invalid signature'], 400);
        }

        // Handle the checkout.session.completed event
        if ($event->type == 'checkout.session.completed') {
            $session = $event->data->object;
            $userId = $session->client_reference_id;
            
            if ($userId) {
                $user = User::find($userId);
                if ($user) {
                    $user->subscriptionStatus = 'premium';
                    $user->save();
                    \Log::info("User {$userId} successfully upgraded to premium via Stripe Checkout.");
                }
            }
        }
        
        // Handle invoice.payment_failed (optional downgrade)
        if ($event->type == 'invoice.payment_failed') {
            $invoice = $event->data->object;
            $customerEmail = $invoice->customer_email;
            
            if ($customerEmail) {
                $user = User::where('email', $customerEmail)->first();
                if ($user) {
                    $user->subscriptionStatus = 'free';
                    $user->save();
                    \Log::info("User {$user->id} downgraded to free due to invoice payment failure.");
                }
            }
        }

        return response()->json(['status' => 'success']);
    }
}
