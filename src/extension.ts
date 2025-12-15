import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {

  const portal = vscode.commands.registerCommand('desaysv-smgc.opensmgc', () => {
    openWebview('https://example.com');
  });

  const toolA = vscode.commands.registerCommand('desaysv-smgc.toolA', () => {
    openWebview('https://example.com/toolA');
  });

  const toolB = vscode.commands.registerCommand('desaysv-smgc.toolB', () => {
    openWebview('https://example.com/toolB');
  });

  context.subscriptions.push(portal, toolA, toolB);

}

function openWebview(url: string) {
  const panel = vscode.window.createWebviewPanel(
    'smgcWeb',
    'SMGC Web',
    vscode.ViewColumn.One,
    { enableScripts: true }
  );
  panel.webview.html = `
    <!DOCTYPE html>
    <html>
      <body style="margin:0;padding:0;">
        <iframe src="${url}" style="width:100%;height:100vh;border:none;"></iframe>
      </body>
    </html>
  `;
}


// This method is called when your extension is deactivated
export function deactivate() {}
