# CLI 安裝測試固件（2 個 VSCode Extension + 3 個 Claude Code Skill）設計文件

日期：2026-06-12
目的：在 `D:\ProjectTWM\TMC\tmc_download` 下產生一組「簡易但可實際安裝、可驗證」的測試固件，供 Taylor 測試某個自動化安裝 CLI 使用。

## 範圍

填充既有的 5 個空資料夾：

- `vsext_CodeDouck`、`vsext_CodeReview` — 2 個 VSCode extension，最終交付物為各自資料夾根目錄下的 `.vsix` 檔
- `skill_FunctionPoint`、`skill_SDD`、`skill_UX` — 3 個 Claude Code skill（`SKILL.md` 格式）

不在範圍內：CLI 本身、extension 上架、TypeScript 編譯流程、測試框架。

## VSCode Extensions

兩個 extension 結構相同，純 JavaScript、不需編譯步驟。

| 資料夾 | Extension ID | 命令 ID | 命令標題 |
|---|---|---|---|
| `vsext_CodeDouck` | `taylor-test.codedouck` | `codedouck.hello` | `CodeDouck: Hello` |
| `vsext_CodeReview` | `taylor-test.codereview` | `codereview.hello` | `CodeReview: Hello` |

每個資料夾內容：

```
vsext_XXX/
├── package.json      # publisher: taylor-test, engines.vscode: ^1.75.0,
│                     # contributes.commands 一個命令, main: ./extension.js
├── extension.js      # activate() 中 registerCommand，執行時 showInformationMessage
├── LICENSE           # MIT（避免 vsce 打包時的互動提示）
├── README.md         # 一句話說明
├── CHANGELOG.md      # 0.0.1 初版
└── XXX-0.0.1.vsix    # 打包產物（vsce package 產生）
```

打包指令：`npx @vscode/vsce package --allow-missing-repository`（在各 extension 資料夾內執行）。

## Claude Code Skills

每個資料夾一個 `SKILL.md`，標準 YAML frontmatter（`name`、`description`），內文約 20-30 行簡單指引。

| 資料夾 | frontmatter name | description 主題 |
|---|---|---|
| `skill_FunctionPoint` | `function-point` | 簡易功能點（Function Point）估算指引 |
| `skill_SDD` | `sdd` | 簡易規格驅動開發（Spec-Driven Development）流程 |
| `skill_UX` | `ux-review` | 簡易 UX 檢查清單 |

注意：資料夾名稱與 frontmatter name 不同（已和 Taylor 確認），由待測 CLI 負責安裝時的資料夾命名。

## 驗證

1. **Extension**：兩個 `.vsix` 各執行一次 `code --install-extension <vsix>`，以 `code --list-extensions` 確認出現 `taylor-test.codedouck`、`taylor-test.codereview`，驗證後 `code --uninstall-extension` 還原環境。
2. **Skill**：確認三個 `SKILL.md` 的 YAML frontmatter 可正確解析、`name` 符合 kebab-case 規範。

## 錯誤處理

- 若 `vsce` 打包因缺欄位失敗，補上對應欄位（如 `repository` 用 `--allow-missing-repository` 跳過）後重試。
- 測試安裝後一律解除安裝，不留殘留。
