<?php
function rv_private_config(): array
{
    static $config = null;
    if ($config !== null) {
        return $config;
    }

    $config = [];
    $local = __DIR__ . '/private_config.php';
    if (is_file($local)) {
        $loaded = require $local;
        if (is_array($loaded)) {
            $config = $loaded;
        }
    }
    return $config;
}

function rv_cfg(string $section, string $key, ?string $env = null, $default = null)
{
    $config = rv_private_config();
    if (isset($config[$section]) && array_key_exists($key, $config[$section])) {
        return $config[$section][$key];
    }
    if ($env) {
        $value = getenv($env);
        if ($value !== false && $value !== '') {
            return $value;
        }
    }
    return $default;
}
