# 計畫表與著色頁 / Printable templates

本工具產生的計畫表與著色頁是一般列印參考，不是醫療、教育或專業建議，也不能取代專業評估。

These printables are general planning and activity sheets. They are not medical, educational, or professional advice and do not replace a professional assessment.

## 紙張 / Paper

- A4：210 × 297 mm
- Letter：8.5 × 11 in

頁面用 `window.print()` 與列印 CSS 輸出。請在瀏覽器列印對話框選擇「另存為 PDF」。`@page` 會依所選紙張設定尺寸。

The page uses `window.print()` and print CSS. In the browser print dialog, choose Save as PDF. `@page` follows the selected paper size.

## 範本 / Templates

1. 週計畫表：星期一到星期日，外加筆記欄。
2. 每日待辦：12 列核取方塊與筆記。
3. 30 日習慣表：6 列習慣，日期 1 到 30。
4. 喝水／起身／休息紀錄：一週七天，每天可勾選喝水杯數、起身與休息。
5. 著色頁：由程式繪製的 SVG，圖樣為曼陀羅、幾何、花朵或星星。

標籤語言可與頁面語言不同。可選標題最長 80 字，寫入頁面前會跳脫 HTML。

## 著色頁圖樣 / Coloring patterns

圖形全部由 `js/patterns.js` 以圓、橢圓、多邊形、線段與路徑畫出。沒有第三方圖片、字型或剪貼圖。相同種子會得到相同圖樣。

All shapes are drawn in `js/patterns.js` with circles, ellipses, polygons, lines, and paths. There are no third-party images, fonts, or clip art. The same seed rebuilds the same page.

## 偏好設定 / Preferences

可選擇把範本、紙張、標籤語言、標題、圖樣與種子存在這台裝置的 localStorage。可用「清除偏好設定」刪除。不會上傳。

## 測試 / Tests

```bash
node printables/tests/printables.test.js
```
