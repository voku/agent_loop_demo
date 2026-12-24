#!/usr/bin/env bash
# E5: run the same small calls on old and new versions of the two independent libraries.
# usage: libraries.sh <Arrayy checkout> <portable-utf8 checkout>
set -euo pipefail
at() { git -C "$1" -c advice.detachedHead=false checkout -q --force "$2"; git -C "$1" clean -fdxq; composer install --working-dir="$1" --no-dev --no-interaction --no-progress --ignore-platform-reqs -q; }
for c in bcaba929272b~1 bcaba929272b 87283f2747cf 41f2c832e2ea~1 41f2c832e2ea 22093526441a; do
  at "$2" "$c"
  printf 'portable-utf8 %-12s opt-out set, mbstring on ISO-8859-1: ' "$c"
  php -d error_reporting=0 -r '
    mb_internal_encoding("ISO-8859-1"); define("PORTABLE_UTF8__DISABLE_AUTO_ENCODING", 1); require $argv[1] . "/vendor/autoload.php";
    echo "encoding in use ", mb_internal_encoding(), ", strlen(ä) = ", voku\helper\UTF8::strlen("ä"), ", strtoupper(ä) = ", bin2hex(voku\helper\UTF8::strtoupper("ä")), " (right: 1 and c384)\n";' "$2"
done
for c in 5eb8ea37fcc0~1 5eb8ea37fcc0 c795e07ecb3d; do
  at "$1" "$c"
  printf 'Arrayy %-12s ' "$c"
  php -d error_reporting=0 -r '
    require $argv[1] . "/vendor/autoload.php"; $data = ["user" => ["mail" => "m", "name" => "n"], "other" => 1];
    $a = new Arrayy\Arrayy($data); $r = $a->remove("user.mail")->toArray(); $b = new Arrayy\Arrayy($data); $b->delete("user.mail");
    echo "remove() leaves ", json_encode($r), ", delete() leaves ", json_encode($b->toArray()), "\n";' "$1"
done
