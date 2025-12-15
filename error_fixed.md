rm -r node_modules
rm package-lock.json
npm install
npm install --save-dev @types/vscode@1.106.0 --legacy-peer-deps
npm list @types/vscode
vsce package