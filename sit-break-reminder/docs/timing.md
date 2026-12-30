# 計時與行事曆 / Timing and calendar export

本工具的提醒是一般作息參考，不是醫療或專業建議，也不能取代專業評估。

These reminders are general routine prompts. They are not medical or professional advice and do not replace a professional assessment.

## 倒數 / Countdown

開始時記錄結束時間：

```
endAt = now + minutes × 60 × 1000
remainingMs = max(0, endAt − now)
```

畫面用 `remainingMs` 顯示。每次 tick 與 `visibilitychange`（頁面回到前景）都用同一個公式重算，不依賴「經過了幾次 interval」。

暫停時把當下剩餘毫秒存起來，結束時間清空。繼續時：

```
endAt = now + remainingMs
```

重設回到所選分鐘數的尚未開始狀態。

## 自訂分鐘 / Custom minutes

預設可選 30、45、50、60 分鐘。自訂須為 5 到 120 的整數。空白、非數字、負數或超出範圍時顯示錯誤，不套用。

## 行事曆 / .ics

下載的檔案只含重複休息提醒：

- `RRULE:FREQ=MINUTELY;INTERVAL=<minutes>`
- 顯示用 `VALARM`
- 不含姓名、電子郵件、地點或其他個人資料

部分日曆應用對「每 N 分鐘」重複的支援不同。若匯入後沒有重複，請改用該日曆內建的重複提醒，或把本頁留在前景使用。

手機鎖屏或瀏覽器在背景時，網頁計時與通知可能延遲。需要較穩定的提醒時，請使用行事曆匯出。

## 測試 / Tests

```bash
node sit-break-reminder/tests/timer.test.js
```
