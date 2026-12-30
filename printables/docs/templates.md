# 計畫表與著色頁 / Printable templates

本工具產生的計畫表與著色頁是一般列印參考，不是醫療、教育或專業建議，也不能取代專業評估。

These printables are general planning and activity sheets. They are not medical, educational, or professional advice and do not replace a professional assessment.

## 使用條款 / Usage terms

產生的計畫表與著色頁僅供家庭與自己任教的課堂使用。不得轉售，也不得上傳或分享這些檔案。不得用於付費課程、補習班或安親班。程式碼採 MIT 授權。MIT 只涵蓋程式碼，不涵蓋列印成品的使用條款。

Generated planners and coloring pages are for home and your own classroom use only. Do not resell, upload, or share the files. Not for paid courses, cram schools, or tutoring centers. The code is MIT-licensed. MIT covers the code, not the terms for printed output.

- 繁體中文：僅供家庭與自己任教的課堂使用。不得轉售、上傳或分享檔案。不得用於付費課程、補習班或安親班。
- English: Home and own-classroom use only. Do not resell, upload, or share the files. Not for paid courses, cram schools, or tutoring centers.
- 日本語：家庭とご自身の授業での使用に限ります。ファイルの転売、アップロード、共有はできません。有料講座、学習塾、家庭教師などの指導機関では使用できません。
- Bahasa Indonesia: Hanya untuk rumah dan kelas Anda sendiri. Jangan menjual kembali, mengunggah, atau membagikan berkas. Tidak untuk kursus berbayar, bimbingan belajar, atau pusat les.
- Tiếng Việt: Chỉ dùng tại nhà và lớp học của chính bạn. Không bán lại, tải lên hoặc chia sẻ tệp. Không dùng cho khóa học trả phí, trung tâm luyện thi hoặc trung tâm gia sư.
- Tagalog: Para sa bahay at sariling classroom lang. Huwag ibenta muli, i-upload, o ibahagi ang mga file. Hindi para sa bayad na kurso, cram school, o tutoring center.

每張列印頁頁尾都有一行簡短聲明，語言跟隨所選的標籤語言。

Each printed page ends with a short footer in the chosen label language.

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
