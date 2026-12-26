#!/bin/sh
# Renders the logo in frontend/src/logo.js into the integration's brand images and the
# docs' phone shortcut icon, in the same throwaway browser container as the screenshots.
set -e
cd "$(dirname "$0")/.."
PLAYWRIGHT_VERSION=$(sed -n 's/.*"playwright-core": "\(.*\)".*/\1/p' frontend/package.json)
mkdir -p custom_components/itadaki/brand
# node_modules is a throwaway volume: the panel build installs it for another platform.
podman run --rm -v "$PWD/frontend":/app:ro,z -v /app/node_modules \
  -v "$PWD/custom_components/itadaki/brand":/brand:z -v "$PWD/docs/images":/out:z -w /app \
  mcr.microsoft.com/playwright:v$PLAYWRIGHT_VERSION-noble \
  sh -c "npm ci --no-audit --no-fund --loglevel=error && node tools/icons.js /brand /out"
