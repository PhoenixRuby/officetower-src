#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
find src/js -name '*.js' -exec node --check {} \;
