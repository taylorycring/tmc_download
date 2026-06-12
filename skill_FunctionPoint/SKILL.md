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
