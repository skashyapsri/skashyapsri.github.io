#!/bin/sh
# Builds the site and publishes dist/ to gh-pages as one new commit. Never force-pushes.
set -eu
cd "$(dirname "$0")/.."
npx astro build
rm -rf dist/resume # only the PDF is public
TREE=$(GIT_INDEX_FILE="$(mktemp -u)" sh -c 'git --work-tree=dist add -A -f . && git write-tree')
git fetch -q origin gh-pages
COMMIT=$(git commit-tree "$TREE" -p origin/gh-pages -m "${1:-Publish site}")
echo "Built commit $COMMIT"
git push origin "$COMMIT:refs/heads/gh-pages"
