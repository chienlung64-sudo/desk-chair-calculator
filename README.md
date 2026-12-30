# 桌椅高度計算器

輸入穿鞋坐姿量到的膝窩高度與手肘離地高度，估算合適的椅面、桌面高度，以及桌子偏高時是否需要腳踏墊。

**立即使用：** https://chienlung64-sudo.github.io/desk-chair-calculator/

（GitHub Pages 需在儲存庫設定中啟用後，此網址才會公開。）

## 功能

- 建議椅面高度約等於膝窩高度
- 建議桌面高度約等於坐姿手肘離地高度
- 可選填目前桌高：桌子偏高時，提示升高椅子並使用同高度腳踏墊；桌子偏低時，提示升高桌子
- 公分／英吋切換
- 空白、負數或超出範圍時顯示錯誤，不產生結果
- 繁體中文、English、日本語、Bahasa Indonesia、Tiếng Việt、Tagalog 六種靜態頁面
- 計算只在瀏覽器進行，無建置步驟、無後端、無分析追蹤

## 使用方法

1. 穿平常工作的鞋子，坐直。
2. 量膝窩高度：從膝蓋後方彎曲處垂直量到地面。
3. 量手肘離地高度：手肘約 90 度，從手肘底部量到地面。
4. 可選填目前桌面高度。
5. 按「計算」。可用「重設」清空欄位。

公式與合理範圍見 [docs/formula.md](docs/formula.md)。

本機測試：

```bash
node tests/calculator.test.js
```

本機預覽：在專案根目錄執行 `python3 -m http.server 8080`，再開啟 `http://localhost:8080/`。

## 隱私與免責聲明

輸入的尺寸只在瀏覽器內計算，不會上傳，也不會被本工具儲存。

本工具的結果是簡化的參考值，不是醫療或人因工程專業建議，也不能取代專業評估。若有疼痛、舊傷或特殊需求，請尋求專業協助。

## 相關資源

- 繁體中文：https://chienhomeoffice.com/?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- English：https://chienhomeoffice.com/en?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- 日本語：https://chienhomeoffice.com/ja?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Bahasa Indonesia：https://chienhomeoffice.com/id?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Tiếng Việt：https://chienhomeoffice.com/vi?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Tagalog：https://chienhomeoffice.com/tl?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator

## 揭露

本專案維護者也經營 chienhomeoffice.com；該網站部分連結為分潤連結，透過連結購買，維護者可能獲得佣金。

## 回報問題

請到本儲存庫的 Issues 回報。請勿張貼身高以外的個人資料、聯絡方式或其他敏感資訊。

## 授權

[MIT](LICENSE) © 2026 Chien Home Office
