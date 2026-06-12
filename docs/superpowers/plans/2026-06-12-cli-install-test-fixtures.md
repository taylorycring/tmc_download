# CLI 安裝測試固件 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在 `D:\ProjectTWM\TMC\tmc_download` 既有的 5 個空資料夾中，產生 2 個可安裝的 VSCode extension（.vsix）與 3 個 Claude Code skill（SKILL.md），供自動化安裝 CLI 測試使用。

**Architecture:** 兩個 extension 為純 JavaScript（無編譯步驟），各含一個命令面板命令，以 `npx @vscode/vsce package` 打包成 .vsix 置於資料夾根目錄。三個 skill 各為單一 `SKILL.md`，標準 YAML frontmatter。最後以 `code --install-extension` 實測安裝並還原。

**Tech Stack:** Node.js v20、@vscode/vsce（npx 隨用隨抓）、VS Code CLI、Claude Code skill 格式。

**注意:** 本目錄不是 git repository（Taylor 的專案為本地作業），所有 commit 步驟省略，每個任務以驗證指令收尾。所有指令在 PowerShell 執行，工作目錄為 `D:\ProjectTWM\TMC\tmc_download`。

---

### Task 1: vsext_CodeDouck extension 原始碼與打包

**Files:**
- Create: `vsext_CodeDouck/package.json`
- Create: `vsext_CodeDouck/extension.js`
- Create: `vsext_CodeDouck/LICENSE`
- Create: `vsext_CodeDouck/README.md`
- Create: `vsext_CodeDouck/CHANGELOG.md`
- 產物: `vsext_CodeDouck/codedouck-0.0.1.vsix`

- [ ] **Step 1: 寫入 `vsext_CodeDouck/package.json`**

```json
{
  "name": "codedouck",
  "displayName": "CodeDouck",
  "description": "Test fixture extension for CLI auto-install testing.",
  "version": "0.0.1",
  "publisher": "taylor-test",
  "license": "MIT",
  "engines": {
    "vscode": "^1.75.0"
  },
  "categories": ["Other"],
  "main": "./extension.js",
  "contributes": {
    "commands": [
      {
        "command": "codedouck.hello",
        "title": "CodeDouck: Hello"
      }
    ]
  }
}
```

- [ ] **Step 2: 寫入 `vsext_CodeDouck/extension.js`**

```javascript
const vscode = require('vscode');

function activate(context) {
  const disposable = vscode.commands.registerCommand('codedouck.hello', () => {
    vscode.window.showInformationMessage('Hello from CodeDouck! Extension installed successfully.');
  });
  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = { activate, deactivate };
```

- [ ] **Step 3: 寫入 `vsext_CodeDouck/LICENSE`**

```
MIT License

Copyright (c) 2026 taylor-test

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

- [ ] **Step 4: 寫入 `vsext_CodeDouck/README.md`**

```markdown
# CodeDouck

Test fixture extension for CLI auto-install testing.

Provides one command: `CodeDouck: Hello` — shows an information message.
```

- [ ] **Step 5: 寫入 `vsext_CodeDouck/CHANGELOG.md`**

```markdown
# Change Log

## 0.0.1

- Initial test fixture release.
```

- [ ] **Step 6: 打包成 .vsix**

Run（PowerShell）：
```powershell
Set-Location D:\ProjectTWM\TMC\tmc_download\vsext_CodeDouck; npx --yes @vscode/vsce package --allow-missing-repository
```
Expected: 輸出 `Packaged: ...codedouck-0.0.1.vsix (5 files, ...)`，無 error。

- [ ] **Step 7: 驗證 .vsix 存在**

Run：
```powershell
Test-Path D:\ProjectTWM\TMC\tmc_download\vsext_CodeDouck\codedouck-0.0.1.vsix
```
Expected: `True`

---

### Task 2: vsext_CodeReview extension 原始碼與打包

**Files:**
- Create: `vsext_CodeReview/package.json`
- Create: `vsext_CodeReview/extension.js`
- Create: `vsext_CodeReview/LICENSE`
- Create: `vsext_CodeReview/README.md`
- Create: `vsext_CodeReview/CHANGELOG.md`
- 產物: `vsext_CodeReview/codereview-0.0.1.vsix`

- [ ] **Step 1: 寫入 `vsext_CodeReview/package.json`**

```json
{
  "name": "codereview",
  "displayName": "CodeReview",
  "description": "Test fixture extension for CLI auto-install testing.",
  "version": "0.0.1",
  "publisher": "taylor-test",
  "license": "MIT",
  "engines": {
    "vscode": "^1.75.0"
  },
  "categories": ["Other"],
  "main": "./extension.js",
  "contributes": {
    "commands": [
      {
        "command": "codereview.hello",
        "title": "CodeReview: Hello"
      }
    ]
  }
}
```

- [ ] **Step 2: 寫入 `vsext_CodeReview/extension.js`**

```javascript
const vscode = require('vscode');

function activate(context) {
  const disposable = vscode.commands.registerCommand('codereview.hello', () => {
    vscode.window.showInformationMessage('Hello from CodeReview! Extension installed successfully.');
  });
  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = { activate, deactivate };
```

- [ ] **Step 3: 寫入 `vsext_CodeReview/LICENSE`**

與 Task 1 Step 3 完全相同的 MIT License 全文（Copyright (c) 2026 taylor-test）：

```
MIT License

Copyright (c) 2026 taylor-test

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

- [ ] **Step 4: 寫入 `vsext_CodeReview/README.md`**

```markdown
# CodeReview

Test fixture extension for CLI auto-install testing.

Provides one command: `CodeReview: Hello` — shows an information message.
```

- [ ] **Step 5: 寫入 `vsext_CodeReview/CHANGELOG.md`**

```markdown
# Change Log

## 0.0.1

- Initial test fixture release.
```

- [ ] **Step 6: 打包成 .vsix**

Run（PowerShell）：
```powershell
Set-Location D:\ProjectTWM\TMC\tmc_download\vsext_CodeReview; npx --yes @vscode/vsce package --allow-missing-repository
```
Expected: 輸出 `Packaged: ...codereview-0.0.1.vsix (5 files, ...)`，無 error。

- [ ] **Step 7: 驗證 .vsix 存在**

Run：
```powershell
Test-Path D:\ProjectTWM\TMC\tmc_download\vsext_CodeReview\codereview-0.0.1.vsix
```
Expected: `True`

---

### Task 3: skill_FunctionPoint 的 SKILL.md

**Files:**
- Create: `skill_FunctionPoint/SKILL.md`

- [ ] **Step 1: 寫入 `skill_FunctionPoint/SKILL.md`**

```markdown
---
name: function-point
description: 以簡易功能點（Function Point）方法估算軟體規模。當使用者要求估算開發工作量、功能點數，或問「這個功能要做多久」時使用。
---

# 簡易功能點估算

協助使用者用簡化版 Function Point 方法估算軟體規模。

## 估算步驟

1. 盤點五種功能類型的數量：
   - **EI（External Input）**：使用者輸入畫面、表單
   - **EO（External Output）**：報表、匯出檔
   - **EQ（External Inquiry）**：查詢畫面
   - **ILF（Internal Logical File）**：系統內部維護的資料表
   - **EIF（External Interface File）**：引用外部系統的資料
2. 套用簡化權重（一律視為 Average）：
   - EI ×4、EO ×5、EQ ×4、ILF ×10、EIF ×7
3. 加總得出 Unadjusted Function Points（UFP）。
4. 以團隊生產力（預設 8 FP/人月）換算人月。

## 輸出格式

以表格列出各類型的項目清單、數量、權重、小計，最後給出 UFP 總計與人月估算。
若使用者未提供生產力數據，註明使用預設值 8 FP/人月。
```

- [ ] **Step 2: 驗證 frontmatter 格式**

Run：
```powershell
Get-Content D:\ProjectTWM\TMC\tmc_download\skill_FunctionPoint\SKILL.md -TotalCount 5
```
Expected: 第 1 行為 `---`，含 `name: function-point` 與 `description:` 行，第 5 行內出現第二個 `---` 前皆為合法 YAML。

---

### Task 4: skill_SDD 的 SKILL.md

**Files:**
- Create: `skill_SDD/SKILL.md`

- [ ] **Step 1: 寫入 `skill_SDD/SKILL.md`**

```markdown
---
name: sdd
description: 以簡易規格驅動開發（Spec-Driven Development）流程開發功能。當使用者要求「先寫規格再實作」、建立功能規格書，或提到 SDD 時使用。
---

# 簡易規格驅動開發（SDD）

在動手寫程式前，先產出一份精簡規格並取得使用者確認。

## 流程

1. **釐清需求**：用一句話複述使用者要的功能，確認理解一致。
2. **撰寫規格**：在專案 `docs/specs/` 下建立 `<功能名>.md`，內容包含：
   - 目標（一段話）
   - 使用情境（條列 2-3 個）
   - 驗收條件（可勾選的 checklist）
   - 不做什麼（明確排除範圍）
3. **取得確認**：請使用者確認規格後才開始實作。
4. **依規格實作**：每完成一項驗收條件就在規格中打勾。
5. **收尾**：全部勾完後，向使用者回報並附上規格檔路徑。

## 原則

- 規格保持一頁以內，能用 checklist 就不寫長文。
- 規格與實作不符時，先改規格再改程式。
```

- [ ] **Step 2: 驗證 frontmatter 格式**

Run：
```powershell
Get-Content D:\ProjectTWM\TMC\tmc_download\skill_SDD\SKILL.md -TotalCount 5
```
Expected: 第 1 行為 `---`，含 `name: sdd` 與 `description:` 行。

---

### Task 5: skill_UX 的 SKILL.md

**Files:**
- Create: `skill_UX/SKILL.md`

- [ ] **Step 1: 寫入 `skill_UX/SKILL.md`**

```markdown
---
name: ux-review
description: 以簡易 UX 檢查清單審查介面設計。當使用者要求 UX 審查、介面健檢，或問「這個畫面有什麼 UX 問題」時使用。
---

# 簡易 UX 檢查清單

對使用者提供的畫面（截圖、HTML、元件程式碼）逐項檢查並回報。

## 檢查項目

1. **可見性**：目前狀態是否清楚？（載入中、成功、失敗有無回饋）
2. **一致性**：按鈕樣式、用詞、版面間距是否前後一致？
3. **防錯**：破壞性操作有無確認？表單有無即時驗證？
4. **效率**：常用操作幾步內可完成？有無提供快捷鍵？
5. **可讀性**：字級、對比是否足夠？資訊層級是否分明？
6. **行動裝置**：小螢幕下是否仍可操作？觸控目標是否夠大？

## 輸出格式

逐項給出「通過 / 需改善 / 不適用」，需改善的項目附上：
- 問題描述（一句話）
- 具體建議（一句話）

最後依嚴重度排序，列出前三個最值得先修的問題。
```

- [ ] **Step 2: 驗證 frontmatter 格式**

Run：
```powershell
Get-Content D:\ProjectTWM\TMC\tmc_download\skill_UX\SKILL.md -TotalCount 5
```
Expected: 第 1 行為 `---`，含 `name: ux-review` 與 `description:` 行。

---

### Task 6: 端對端驗證（安裝測試與還原）

**Files:** 無新增檔案，僅執行驗證。

- [ ] **Step 1: 安裝兩個 .vsix**

Run：
```powershell
code --install-extension D:\ProjectTWM\TMC\tmc_download\vsext_CodeDouck\codedouck-0.0.1.vsix; code --install-extension D:\ProjectTWM\TMC\tmc_download\vsext_CodeReview\codereview-0.0.1.vsix
```
Expected: 各輸出 `Extension '...' was successfully installed.`

- [ ] **Step 2: 確認已安裝**

Run：
```powershell
code --list-extensions | Select-String 'taylor-test'
```
Expected: 列出 `taylor-test.codedouck` 與 `taylor-test.codereview` 兩行。

- [ ] **Step 3: 解除安裝還原環境**

Run：
```powershell
code --uninstall-extension taylor-test.codedouck; code --uninstall-extension taylor-test.codereview
```
Expected: 各輸出 `Extension '...' was successfully uninstalled.`

- [ ] **Step 4: 確認已移除**

Run：
```powershell
code --list-extensions | Select-String 'taylor-test'
```
Expected: 無輸出。

- [ ] **Step 5: 最終檔案清點**

Run：
```powershell
Get-ChildItem D:\ProjectTWM\TMC\tmc_download -Recurse -File | Select-Object FullName
```
Expected: 5 個資料夾各有對應檔案——兩個 extension 資料夾各 6 個檔案（含 .vsix），三個 skill 資料夾各 1 個 `SKILL.md`，加上 `docs/superpowers/` 下的 spec 與 plan。
```
