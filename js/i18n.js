/**
 * UI strings for validation and results. Page copy lives in each HTML file.
 */
(function (root) {
  "use strict";

  var STRINGS = {
    "zh-TW": {
      empty: "請填寫這個欄位。",
      invalid: "請輸入數字。",
      negative: "請輸入大於 0 的數值。",
      range: "請輸入 {min} 到 {max} {unit} 之間的數值。",
      elbowBelowKnee: "手肘離地高度應高於膝窩高度。請確認兩個數字都是坐姿、穿鞋時量到的。",
      unitCm: "公分",
      unitIn: "英吋",
      seatLabel: "建議椅面高度",
      deskLabel: "建議桌面高度",
      seatHint: "約等於膝窩高度，讓雙腳能平放、大腿接近水平。",
      deskHint: "約等於坐姿手肘離地高度，讓前臂接近水平、肩膀放鬆。",
      match: "目前桌高已接近建議桌面高度，可維持現況，再微調椅子讓手肘自然落下。",
      raiseChair:
        "目前桌面比建議高度高 {diff} {unit}。可將椅子升高約 {diff} {unit}（椅面約 {seat} {unit}），並使用約 {diff} {unit} 高的腳踏墊，讓雙腳有支撐。",
      raiseDesk: "目前桌面比建議高度低 {diff} {unit}。可將桌子升高約 {diff} {unit}，或改用可調高度的桌子。",
      resultTitle: "計算結果",
      formulaNote: "以上為本工具的簡化參考值，實際舒適度仍依椅子、鞋子與個人習慣而異。",
    },
    en: {
      empty: "Please fill in this field.",
      invalid: "Please enter a number.",
      negative: "Please enter a value greater than 0.",
      range: "Please enter a value between {min} and {max} {unit}.",
      elbowBelowKnee:
        "Elbow-to-floor height should be higher than popliteal height. Check that both numbers were measured while seated, with shoes on.",
      unitCm: "cm",
      unitIn: "in",
      seatLabel: "Suggested seat height",
      deskLabel: "Suggested desk height",
      seatHint: "About the same as popliteal height, so feet can rest flat and thighs stay near level.",
      deskHint: "About the same as seated elbow-to-floor height, so forearms stay near level and shoulders can relax.",
      match: "Your current desk is already close to the suggested height. Keep it, and fine-tune the chair so your elbows hang naturally.",
      raiseChair:
        "Your desk is {diff} {unit} higher than the suggested height. Raise the chair by about {diff} {unit} (seat near {seat} {unit}) and use a footrest about {diff} {unit} high so your feet stay supported.",
      raiseDesk:
        "Your desk is {diff} {unit} lower than the suggested height. Raise the desk by about {diff} {unit}, or use a desk with adjustable height.",
      resultTitle: "Results",
      formulaNote: "These are simplified reference values from this tool. Comfort still depends on the chair, shoes, and personal habit.",
    },
    ja: {
      empty: "この欄を入力してください。",
      invalid: "数字を入力してください。",
      negative: "0 より大きい値を入力してください。",
      range: "{min} から {max} {unit} の範囲で入力してください。",
      elbowBelowKnee: "ひじから床までの高さは、膝裏の高さより高くなるはずです。靴を履いて座った状態で測ったか確認してください。",
      unitCm: "cm",
      unitIn: "インチ",
      seatLabel: "座面の目安の高さ",
      deskLabel: "天板の目安の高さ",
      seatHint: "膝裏の高さとほぼ同じです。足裏が床につき、太ももが水平に近くなります。",
      deskHint: "座ったときのひじから床までの高さとほぼ同じです。前腕が水平に近く、肩の力を抜きやすくなります。",
      match: "今の机の高さは目安に近いです。そのままで大丈夫です。ひじが自然に下りるよう、椅子を少し調整してください。",
      raiseChair:
        "今の机は目安より {diff} {unit} 高いです。椅子を約 {diff} {unit} 上げ（座面は約 {seat} {unit}）、同じくらいの高さのフットレストを使うと、足を支えやすくなります。",
      raiseDesk: "今の机は目安より {diff} {unit} 低いです。机を約 {diff} {unit} 上げるか、高さ調節できる机を検討してください。",
      resultTitle: "計算結果",
      formulaNote: "このツールの簡易な目安です。座り心地は椅子、靴、個人の習慣でも変わります。",
    },
    id: {
      empty: "Harap isi kolom ini.",
      invalid: "Harap masukkan angka.",
      negative: "Harap masukkan nilai lebih besar dari 0.",
      range: "Harap masukkan nilai antara {min} dan {max} {unit}.",
      elbowBelowKnee:
        "Tinggi siku ke lantai harus lebih tinggi daripada tinggi lipatan lutut. Pastikan kedua angka diukur saat duduk dan memakai sepatu.",
      unitCm: "cm",
      unitIn: "inci",
      seatLabel: "Perkiraan tinggi dudukan",
      deskLabel: "Perkiraan tinggi meja",
      seatHint: "Kira-kira sama dengan tinggi lipatan lutut, agar telapak kaki menapak dan paha mendekati rata.",
      deskHint: "Kira-kira sama dengan tinggi siku ke lantai saat duduk, agar lengan bawah mendekati rata dan bahu lebih rileks.",
      match: "Tinggi meja Anda sudah mendekati perkiraan. Pertahankan, lalu sesuaikan kursi agar siku jatuh dengan alami.",
      raiseChair:
        "Meja Anda {diff} {unit} lebih tinggi dari perkiraan. Naikkan kursi sekitar {diff} {unit} (dudukan sekitar {seat} {unit}) dan gunakan pijakan kaki setinggi sekitar {diff} {unit} agar kaki tetap tertopang.",
      raiseDesk:
        "Meja Anda {diff} {unit} lebih rendah dari perkiraan. Naikkan meja sekitar {diff} {unit}, atau gunakan meja yang tingginya bisa diatur.",
      resultTitle: "Hasil",
      formulaNote: "Ini nilai acuan sederhana dari alat ini. Kenyamanan tetap bergantung pada kursi, sepatu, dan kebiasaan masing-masing.",
    },
    vi: {
      empty: "Vui lòng điền ô này.",
      invalid: "Vui lòng nhập một số.",
      negative: "Vui lòng nhập giá trị lớn hơn 0.",
      range: "Vui lòng nhập giá trị từ {min} đến {max} {unit}.",
      elbowBelowKnee:
        "Chiều cao từ khuỷu tay đến sàn phải cao hơn chiều cao khoeo chân. Hãy kiểm tra cả hai số được đo khi ngồi và mang giày.",
      unitCm: "cm",
      unitIn: "inch",
      seatLabel: "Chiều cao mặt ghế gợi ý",
      deskLabel: "Chiều cao mặt bàn gợi ý",
      seatHint: "Xấp xỉ chiều cao khoeo chân, để bàn chân đặt phẳng và đùi gần nằm ngang.",
      deskHint: "Xấp xỉ chiều cao từ khuỷu tay đến sàn khi ngồi, để cẳng tay gần nằm ngang và vai được thả lỏng.",
      match: "Bàn hiện tại đã gần chiều cao gợi ý. Giữ nguyên và chỉnh ghế để khuỷu tay buông tự nhiên.",
      raiseChair:
        "Bàn hiện tại cao hơn mức gợi ý {diff} {unit}. Hãy nâng ghế khoảng {diff} {unit} (mặt ghế khoảng {seat} {unit}) và dùng kê chân cao khoảng {diff} {unit} để chân được đỡ.",
      raiseDesk:
        "Bàn hiện tại thấp hơn mức gợi ý {diff} {unit}. Hãy nâng bàn khoảng {diff} {unit}, hoặc dùng bàn điều chỉnh được chiều cao.",
      resultTitle: "Kết quả",
      formulaNote: "Đây là giá trị tham khảo đơn giản của công cụ này. Cảm giác ngồi còn tùy ghế, giày và thói quen của mỗi người.",
    },
    tl: {
      empty: "Punan ang patlang na ito.",
      invalid: "Maglagay ng numero.",
      negative: "Maglagay ng halagang mas mataas sa 0.",
      range: "Maglagay ng halaga sa pagitan ng {min} at {max} {unit}.",
      elbowBelowKnee:
        "Dapat mas mataas ang taas mula siko hanggang sahig kaysa taas ng likod ng tuhod. Tiyaking parehong sukat ay kuha habang nakaupo at nakasuot ng sapatos.",
      unitCm: "cm",
      unitIn: "pulgada",
      seatLabel: "Iminumungkahing taas ng upuan",
      deskLabel: "Iminumungkahing taas ng mesa",
      seatHint: "Halos kapareho ng taas ng likod ng tuhod, para dumikit ang talampakan at manatiling pahalang ang hita.",
      deskHint: "Halos kapareho ng taas mula siko hanggang sahig habang nakaupo, para pahalang ang bisig at makapagpahinga ang balikat.",
      match: "Malapit na ang kasalukuyang mesa sa iminumungkahing taas. Panatilihin ito, at ayusin ang upuan para natural na nakababa ang siko.",
      raiseChair:
        "Mas mataas ang mesa nang {diff} {unit} kaysa sa iminumungkahing taas. Itaas ang upuan nang humigit-kumulang {diff} {unit} (taas ng upuan mga {seat} {unit}) at gumamit ng footrest na mga {diff} {unit} ang taas para may suporta ang paa.",
      raiseDesk:
        "Mas mababa ang mesa nang {diff} {unit} kaysa sa iminumungkahing taas. Itaas ang mesa nang humigit-kumulang {diff} {unit}, o gumamit ng mesang naaayos ang taas.",
      resultTitle: "Resulta",
      formulaNote: "Pinasimpleng sanggunian lamang ito mula sa tool. Nakadepende pa rin ang ginhawa sa upuan, sapatos, at nakagawian.",
    },
  };

  function format(template, vars) {
    return String(template).replace(/\{(\w+)\}/g, function (_, key) {
      return vars[key] !== undefined ? String(vars[key]) : "";
    });
  }

  function getPack(lang) {
    return STRINGS[lang] || STRINGS.en;
  }

  root.DeskChairI18n = {
    STRINGS: STRINGS,
    format: format,
    getPack: getPack,
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
