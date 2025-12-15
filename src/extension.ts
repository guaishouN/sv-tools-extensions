import * as vscode from 'vscode';
import { spawn, ChildProcess } from 'child_process';
import * as path from 'path';

export function activate(context: vscode.ExtensionContext) {

  const portal = vscode.commands.registerCommand('desaysv-smgc.opensmgc', () => {
    openWebview("SMGC", 'http://www.desaysz.site:3000/');
  });

  const toolA = vscode.commands.registerCommand('desaysv-smgc.toolA', () => {
    openWebview("SMGC", 'http://www.desaysz.site:3000/');
  });

  const toolB = vscode.commands.registerCommand( 'desaysv-smgc.toolB', () => {    
        startSMGCWebServer(context);
        openSMGC();
  });

  const openFoss = vscode.commands.registerCommand('desaysv-smgc.openFoss', () => {
    openWebview("FOSS校验",'http://182.254.228.93:10020/component-validation-dashboard_noleftbar');
  });
    const fossImport = vscode.commands.registerCommand('desaysv-smgc.fossImport', () => {
    openWebview("FOSS导入",'http://182.254.228.93:10020/my-projects');
  });

    const fossExport = vscode.commands.registerCommand('desaysv-smgc.fossExport', () => {
    openWebview("FOSS导出",'http://182.254.228.93:10020/pending-tasks');
  });

      const fossHome = vscode.commands.registerCommand('desaysv-smgc.fossHome', () => {
    openWebview("FOSS导出",'http://182.254.228.93:10020/home');
  });


  context.subscriptions.push(portal, toolA, toolB, openFoss, fossImport, fossExport, fossHome);
    context.subscriptions.push({
    dispose: () => {
      stopSMGCWebServer();
    }
  });
}


let webServer: ChildProcess | undefined;

function stopSMGCWebServer() {
  webServer?.kill();
  webServer = undefined;
}

function startSMGCWebServer(context: vscode.ExtensionContext) {
    if (webServer) {
        return;
    }

    const serverPath = path.join(context.extensionPath, 'server.js');
    const distPath = path.join(context.extensionPath, 'web', 'dist');

    const nodePath = process.execPath;
    webServer = spawn(
        nodePath,
        [serverPath, distPath],
        {
            shell: true,
            env: process.env
        }
    );

    webServer.stdout?.on('data', (data) => {
        console.log(`[SGMC WEB] ${data.toString()}`);
    });

    webServer.stderr?.on('data', (data) => {
        console.error(`[SGMC WEB ERROR] ${data.toString()}`);
    });

    webServer.on('exit', (code) => {
        console.log(`Web server exited with code ${code}`);
        webServer = undefined;
    });
}


function openSMGC() {
    const panel = vscode.window.createWebviewPanel(
        'sgmcToolB',
        'SGMC Tool B',
        vscode.ViewColumn.One,
        {
            enableScripts: true
        }
    );

    panel.webview.html = `
    <!DOCTYPE html>
    <html>
    <body style="margin:0;padding:0;overflow:hidden">
        <iframe
            src="http://127.0.0.1:3000"
            style="width:100vw;height:100vh;border:none;">
        </iframe>
    </body>
    </html>
    `;
}



function openWebview(title:string, url: string) {
  const panel = vscode.window.createWebviewPanel(
    'smgcWeb',
    title,
    vscode.ViewColumn.One,
    { enableScripts: true }
  );
  panel.webview.html = `
    <!DOCTYPE html>
    <html>
      <body style="margin:0;padding:0;">
        <iframe src="${url}" style="width:100vw;height:100vh;border:none;"></iframe>
      </body>
    </html>
  `;
}


// This method is called when your extension is deactivated
export function deactivate() {}
