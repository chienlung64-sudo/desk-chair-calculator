# 計算公式 / Formula

本工具的結果是簡化的參考值，不是醫療或人因工程專業建議，也不能取代專業評估。若有疼痛、舊傷或特殊需求，請尋求專業協助。

The results are simplified reference values. They are not medical or professional ergonomic advice and do not replace a professional assessment. If you have pain, an old injury, or special needs, seek professional help.

## 輸入 / Inputs

| 代號 | 說明 |
| --- | --- |
| `P` | 穿鞋坐姿膝窩高度（膝窩後方到地面） / seated popliteal height with shoes |
| `E` | 坐姿手肘到地面高度 / seated elbow-to-floor height |
| `D` | 目前桌面高度（可選） / current desk height (optional) |

英吋先換成公分：`cm = inch × 2.54`。

## 建議值 / Recommendations

```
建議椅面高度 = P
建議桌面高度 = E
```

若有填目前桌高 `D`：

```
差距 = D − E

若 差距 > 0：桌子偏高
  → 將椅子升高「差距」
  → 使用高度等於「差距」的腳踏墊
  → 調整後椅面高度 = P + 差距

若 差距 < 0：桌子偏低
  → 將桌子升高「|差距|」

若 差距 ≈ 0：桌高已接近建議值
```

English:

```
recommended seat height = P
recommended desk height = E

if D is given:
  difference = D − E
  if difference > 0: raise the chair by the difference and use a footrest of that height
  if difference < 0: raise the desk by the absolute difference
  if difference ≈ 0: the desk already matches
```

## 合理範圍 / Accepted ranges

超出範圍、空白、負數或非數字時，不產生結果。

| 欄位 | 公分 | 英吋（約） |
| --- | --- | --- |
| 膝窩高度 P | 30–60 | 11.8–23.6 |
| 手肘離地 E | 45–90 | 17.7–35.4 |
| 目前桌高 D | 40–120 | 15.7–47.2 |

另外：`E` 必須大於 `P`。

## 測試 / Tests

```bash
node tests/calculator.test.js
```
