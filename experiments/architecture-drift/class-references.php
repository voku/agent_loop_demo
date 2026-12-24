<?php
// Class references for every distinct src blob on first-parent main. usage: refs.php <autoload> <repo> <ref> <since> <shard> <shards>  -> JSONL blob => {class:[refs]}
declare(strict_types=1); require $argv[1]; [$_, $_a, $repo, $ref, $since, $sh, $n] = $argv;
use PhpParser\Node; use PhpParser\Node\Stmt; use PhpParser\NodeFinder;
$g = static fn(string $c): string => (string)shell_exec('git -C ' . escapeshellarg($repo) . ' ' . $c);
$blobs = []; foreach (array_filter(explode("\n", $g("rev-list --first-parent --since=$since " . escapeshellarg($ref)))) as $c) foreach (explode("\n", $g("ls-tree -r $c src")) as $l) if (preg_match('/ blob ([0-9a-f]{40})\t(.*\.php)$/', $l, $m)) $blobs[$m[1]] = true;
$p = (new PhpParser\ParserFactory())->createForNewestSupportedVersion(); $f = new NodeFinder(); $i = 0;
foreach (array_keys($blobs) as $b) { if ($i++ % (int)$n !== (int)$sh) continue; $o = [];
  try { $a = $p->parse($g("cat-file blob $b")) ?? []; } catch (Throwable) { $a = []; } $t = new PhpParser\NodeTraverser(); $t->addVisitor(new PhpParser\NodeVisitor\NameResolver()); $a = $t->traverse($a);
  foreach ($f->findInstanceOf($a, Stmt\ClassLike::class) as $c) { if (!isset($c->namespacedName)) continue; $r = []; foreach ($f->findInstanceOf([$c], Node\Name\FullyQualified::class) as $x) $r[$x->toString()] = 1; $o[$c->namespacedName->toString()] = [array_keys($r), $c->getEndLine() - $c->getStartLine() + 1]; }
  echo json_encode([$b, $o]), "\n"; }
