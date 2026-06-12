const vscode = require('vscode');

function activate(context) {
  const disposable = vscode.commands.registerCommand('codereview.hello', () => {
    vscode.window.showInformationMessage('Hello from CodeReview! Extension installed successfully.');
  });
  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = { activate, deactivate };
