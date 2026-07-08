<?php
$cookieFile = tempnam(sys_get_temp_dir(), 'cookie');
$ch = curl_init('http://127.0.0.1:8000/admin/login');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_COOKIEJAR, $cookieFile);
$response = curl_exec($ch);
preg_match('/name="csrf-token" content="([^"]+)"/', $response, $csrf);
$csrf = $csrf[1];
preg_match('/wire:snapshot="([^"]+)"/', $response, $snapshot);
$snapshot = html_entity_decode($snapshot[1]);
preg_match('/wire:id="([^"]+)"/', $response, $id);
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
curl_setopt($ch2, CURLOPT_COOKIEFILE, $cookieFile);
curl_setopt($ch2, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'X-Livewire: true',
    'X-CSRF-TOKEN: ' . $csrf
]);
$resp = curl_exec($ch2);
echo "RESPONSE FROM LIVEWIRE UPDATE:\n";
echo $resp;
unlink($cookieFile);
