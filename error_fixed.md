
nvm install 22.20.0
npm install -g vsce
vsce package
安装 code --install-extension desaysv-smgc-0.0.1.vsix

vsce --version
rm -r node_modules
rm package-lock.json
npm install
npm install --save-dev @types/vscode@1.106.0 --legacy-peer-deps
npm list @types/vscode
vsce package

