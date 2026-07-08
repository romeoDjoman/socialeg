<?php
$ch = curl_init('http://127.0.0.1:8000/admin/login');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HEADER, true);
$response = curl_exec($ch);
list($headers, $body) = explode("\r\n\r\n", $response, 2);
preg_match('/laravelsession=([^;]+)/', $headers, $matches);
preg_match('/name="csrf-token" content="([^"]+)"/', $body, $csrf);
$csrf = $csrf[1];
preg_match('/wire:snapshot="([^"]+)"/', $body, $snapshot);
$snapshot = html_entity_decode($snapshot[1]);
preg_match('/wire:id="([^"]+)"/', $body, $id);
$id = $id[1];

$postData = json_encode([
    '_token' => $csrf,
    'components' => [[
        'snapshot' => $snapshot,
        'updates' => [],
        'calls' => [['path' => '', 'method' => 'authenticate', 'params' => []]]
    ]]
]);

$ch2 = curl_init('http://127.0.0.1:8000/livewire/update');
curl_setopt($ch2, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch2, CURLOPT_POST, true);
curl_setopt($ch2, CURLOPT_POSTFIELDS, $postData);
curl_setopt($ch2, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'X-Livewire: true',
    'X-CSRF-TOKEN: ' . $csrf
]);
$resp = curl_exec($ch2);
echo "RESPONSE FROM LIVEWIRE UPDATE:\n";
echo $resp;
