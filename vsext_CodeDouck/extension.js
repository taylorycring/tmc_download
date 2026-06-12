const vscode = require('vscode');

function activate(context) {
  const disposable = vscode.commands.registerCommand('codedouck.hello', () => {
    vscode.window.showInformationMessage('Hello from CodeDouck! Extension installed successfully.');
  });
  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = { activate, deactivate };
