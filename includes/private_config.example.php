<?php
// Copy this file to private_config.php on the server and fill in the values.
// NEVER commit/share private_config.php.
return [
    'db' => [
        'host' => 'YOUR_DB_HOST',
        'user' => 'YOUR_DB_USER',
        'pass' => 'YOUR_DB_PASSWORD',
        'name' => 'YOUR_DB_NAME',
    ],
    'app' => [
        // Set to 'production' on the live hosting provider. This forces all
        // production rate limits even when the provider uses private proxy IPs.
        'environment' => 'production',
        'verification_secret' => 'GENERATE_A_LONG_RANDOM_SECRET',
    ],
    'ai' => [
        // Hugging Face User Access Token. Keep this server-side and never commit/share it.
        'api_key' => 'YOUR_HF_TOKEN',
        'base_url' => 'https://router.huggingface.co/v1',
        // Search model expands/reranks queries; answer model writes the source-grounded response.
        'search_model' => 'Qwen/Qwen3-4B-Instruct-2507:cheapest',
        'chat_model' => 'Qwen/Qwen3-4B-Instruct-2507:cheapest',
        'max_answer_tokens' => 900,
    ],
    'smtp' => [
        'host' => 'smtp.gmail.com',
        'port' => 587,
        'encryption' => 'tls',
        'username' => 'YOUR_SMTP_EMAIL',
        'password' => 'YOUR_SMTP_APP_PASSWORD',
        'from_email' => 'YOUR_SMTP_EMAIL',
        'from_name' => 'ResearchVault',
    ],
];
