# 居家辦公免費工具

本儲存庫提供三個可在瀏覽器直接使用的靜態工具。計算、倒數與列印頁都在裝置上進行，無建置步驟、無後端、無分析追蹤。首頁是工具入口。

## 工具

首頁：https://chienlung64-sudo.github.io/desk-chair-calculator/

1. **桌椅高度計算器** — 輸入穿鞋坐姿量到的膝窩高度與手肘離地高度，估算合適的椅面、桌面高度，以及桌子偏高時是否需要腳踏墊。  
   立即使用：https://chienlung64-sudo.github.io/desk-chair-calculator/calculator/
2. **久坐休息提醒** — 設定 30、45、50、60 或自訂 5 到 120 分鐘，時間到提醒起身、伸展或看遠方，並可下載不含個資的行事曆提醒。  
   立即使用：https://chienlung64-sudo.github.io/desk-chair-calculator/sit-break-reminder/
3. **計畫表與著色頁產生器** — 選擇週計畫、每日待辦、30 日習慣表、喝水／起身／休息紀錄或原創著色頁，預覽後列印 A4 或 Letter，或儲存成 PDF。  
   立即使用：https://chienlung64-sudo.github.io/desk-chair-calculator/printables/

（GitHub Pages 需在儲存庫設定中啟用後，這些網址才會公開。）

---

# 桌椅高度計算器

輸入穿鞋坐姿量到的膝窩高度與手肘離地高度，估算合適的椅面、桌面高度，以及桌子偏高時是否需要腳踏墊。

**立即使用：** https://chienlung64-sudo.github.io/desk-chair-calculator/calculator/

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

---

# 久坐休息提醒

設定間隔後開始倒數，時間到提醒起身、伸展或看遠方。

**立即使用：** https://chienlung64-sudo.github.io/desk-chair-calculator/sit-break-reminder/

## 功能

- 預設 30、45、50、60 分鐘，可自訂 5 到 120 分鐘
- 開始、暫停、繼續、重設
- 時間到顯示畫面提醒，並給簡短伸展或看遠方提示
- 聲音預設關閉，可手動開啟
- 倒數以結束時間計算，切回頁面時重新校正
- 通知只在按下按鈕後詢問權限；不支援時仍顯示畫面提醒
- 可下載重複休息用的 `.ics` 行事曆檔，不含個人資料
- 間隔與聲音偏好存在 localStorage，並提供清除按鈕
- 六種語言靜態頁面

手機鎖屏或瀏覽器在背景時，網頁提醒可能延遲。需要較穩定的提醒，請使用行事曆匯出。

計時與行事曆說明見 [sit-break-reminder/docs/timing.md](sit-break-reminder/docs/timing.md)。

本機測試：

```bash
node sit-break-reminder/tests/timer.test.js
```

---

# 計畫表與著色頁產生器

選擇範本與紙張，預覽後列印或儲存成 PDF。適合家長與老師準備空白練習頁。

**立即使用：** https://chienlung64-sudo.github.io/desk-chair-calculator/printables/

## 功能

- 週計畫表、每日待辦、30 日習慣表、喝水／起身／休息紀錄
- 原創著色頁：曼陀羅、幾何、花朵、星星，全部由程式繪製 SVG
- A4 或 Letter；可用瀏覽器列印或另存 PDF
- 標籤語言可與頁面語言不同；可選填標題
- 不含第三方圖片、字型或剪貼圖；使用系統字型
- 偏好設定可存在 localStorage，並提供清除按鈕
- 六種語言靜態頁面
- 每張列印頁頁尾有簡短聲明，語言跟隨所選標籤語言

範本與圖樣說明見 [printables/docs/templates.md](printables/docs/templates.md)。

## 使用條款

產生的計畫表與著色頁僅供家庭與自己任教的課堂使用。不得轉售，也不得上傳或分享這些檔案。不得用於付費課程、補習班或安親班。

程式碼採 MIT 授權。MIT 只涵蓋程式碼，不涵蓋列印成品的使用條款。

本機測試：

```bash
node printables/tests/printables.test.js
```

本機預覽：在專案根目錄執行 `python3 -m http.server 8080`，再開啟 `http://localhost:8080/`、`http://localhost:8080/calculator/`、`http://localhost:8080/sit-break-reminder/` 與 `http://localhost:8080/printables/`。

## 隱私與免責聲明

計算器輸入的尺寸只在瀏覽器內計算，不會上傳，也不會被本工具儲存。

休息提醒的間隔與聲音偏好只存在這台裝置的瀏覽器。行事曆檔由使用者自行下載，內容只有重複提醒，不含個人資料。

計畫表與著色頁在裝置上產生。偏好設定只存在這台裝置的瀏覽器，不會上傳。

這些工具提供一般參考，不是醫療或專業建議，也不能取代專業評估。若有疼痛、舊傷或特殊需求，請尋求專業協助。計畫表與著色頁也不是教育或專業建議。

## 相關資源

- 繁體中文：https://chienhomeoffice.com/?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- English：https://chienhomeoffice.com/en?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- 日本語：https://chienhomeoffice.com/ja?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Bahasa Indonesia：https://chienhomeoffice.com/id?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Tiếng Việt：https://chienhomeoffice.com/vi?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator
- Tagalog：https://chienhomeoffice.com/tl?utm_source=github&utm_medium=referral&utm_campaign=desk-chair-calculator

久坐休息提醒的對應連結把 `utm_campaign` 換成 `sit-break-reminder`。計畫表與著色頁的對應連結把 `utm_campaign` 換成 `printables`。各語言的 `/sitting` 與 `/sleep` 頁是久坐與睡眠休息相關好物推薦。

## 揭露

本頁連到的頁面含分潤連結，你透過那些連結購買，我可能獲得佣金。規格與價格以各商品頁面為準。

## 回報問題

請到本儲存庫的 Issues 回報。請勿張貼身高以外的個人資料、聯絡方式或其他敏感資訊。

## 授權

程式碼：[MIT](LICENSE) © 2026 Chien Home Office

MIT 只涵蓋程式碼。計畫表與著色頁產生器產出的列印檔，使用條款見上方「使用條款」，不因 MIT 而改變。
