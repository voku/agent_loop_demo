<?php

declare(strict_types=1);

// Usage: hook-settings.php AGENT_LOOP_CHECKOUT
// A project moves its state folder. Which githooks.json do the parts of agent-loop read?

require $argv[1] . '/vendor/autoload.php';

use voku\AgentLoop\GitHooks\GitHookConfig;
use voku\AgentLoop\ProjectLayout;

$root = sys_get_temp_dir() . '/state-root-' . bin2hex(random_bytes(4));
mkdir($root . '/.agent-loop', 0o775, true);
mkdir($root . '/.governance', 0o775, true);
file_put_contents($root . '/.agent-loop/init.json', '{"version":1,"paths":{"state_root":".governance"}}');
$settings = '{"pre_commit":{"checks":[{"name":"probe","command":"true"}]}}';

$named = (new ProjectLayout($root))->gitHooksConfig();
echo 'agent-loop names this file:             ', substr($named, strlen($root) + 1), "\n";
foreach (['.governance', '.agent-loop'] as $folder) {
    file_put_contents($root . '/' . $folder . '/githooks.json', $settings);
    printf("settings only in %-22s the pre-commit hook has %d check(s)\n", $folder . ':', count(GitHookConfig::load($root)->checks));
    unlink($root . '/' . $folder . '/githooks.json');
}
