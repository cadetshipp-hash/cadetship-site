# Rebuilds site.js from src/ (needs: cd src && npm install)
cd "$(dirname "$0")/src" && npx esbuild main.js --bundle --minify --format=esm --target=es2020 --outfile=../site.js
