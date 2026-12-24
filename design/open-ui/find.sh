#!/bin/sh
# Usage: find.sh <tag> | <ten-digit reference code>. Fetches text only, never the recordings.
D="${OPEN_UI_DIR:-$HOME/.cache/open-ui}"
[ -d "$D/.git" ] || git clone -q --depth 1 --filter=blob:none --no-checkout https://github.com/21ar/open-ui "$D" || exit 1
cd "$D" || exit 1
case "$1" in
  "") git ls-tree --name-only HEAD browse/ | sed -n 's/^browse\/tag-\(.*\)-[0-9a-f]*\.md$/\1/p' ;;
  [0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9][0-9]) git show "HEAD:guides/references/$1/DESIGN.md" ;;
  *) f=$(git ls-tree --name-only HEAD browse/ | grep "^browse/tag-$1-[0-9a-f]*\.md$" | head -1)
     [ -n "$f" ] || { echo "No tag '$1'. Run without arguments for the list." >&2; exit 1; }
     git show "HEAD:$f" | sed -n 's/^- .*\[\(.*\)\](.*entry-\([0-9]*\)).*/\2  \1/p' ;;
esac
