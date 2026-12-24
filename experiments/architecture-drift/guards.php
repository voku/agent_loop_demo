<?php
// E4: do the two copies of RedactionGuard agree? usage: guards.php <learning file> <recall file>
declare(strict_types=1);
namespace voku\AgentLearning { final class ValidationException extends \RuntimeException { public function __construct(string $f, ?int $l, ?string $r, string $m) { parent::__construct($m); } } }
namespace {
    [, $learning, $recall] = $argv; require $learning; require $recall;
    $values = ['password=x', 'password = x', 'Password: x', 'token:abc', 'api_key=1', 'api-key: 1', 'apikey=1', 'ms-Mcs-AdmPwd: x', 'my_password=x', 'DB_PASSWORD=x', 'OPENAI_API_KEY: "x"', 'export GITHUB_TOKEN=abc', '{"token": "x"}', '{"token": ""}', 'token: ${{ github.token }}', 'password=$KEY', 'password=<key>', 'password=...', "first line\npassword=x", "a\tpassword=x", "password=\nnext line", "token:\n  - item", 'secret=x', 'client_secret=x', 'access_token=x', 'Authorization: Bearer x', 'https://u:p@h/', 'the password is long', 'tokens: 12', 'token', '',
        ['token' => 'x'], ['note' => 'password=x'], ['note' => "tab\tpassword=x"], ['a' => ['b' => ['api_key' => 'x']]], ['a' => ['DB_PASSWORD' => 'x']], ['token' => ''], ['token' => null], ['tokens' => 5], ['list' => ['fine', 'token: x']]];
    $l = new \voku\AgentLearning\RedactionGuard(); $r = new \voku\AgentRecallCompiler\RedactionGuard(); $different = [];
    $refuses = static function (callable $c): bool { try { $c(); return false; } catch (\RuntimeException) { return true; } };
    foreach ($values as $v) { $a = $refuses(fn () => $l->assertSafeValue($v, 'f')); $b = $refuses(fn () => $r->assertSafe($v, 'f')); if ($a !== $b) { $different[] = json_encode($v) . ' learning ' . ($a ? 'refuses' : 'accepts') . ', recall ' . ($b ? 'refuses' : 'accepts'); } }
    echo count($values), ' values, ', count($different), " answered differently\n"; foreach ($different as $d) { echo '   ', $d, "\n"; }
}
