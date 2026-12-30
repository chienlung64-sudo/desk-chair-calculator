/**
 * Printed-label strings and a few UI status messages.
 * Page chrome lives in each HTML file. Label language can differ from the page.
 */
(function (root) {
  "use strict";

  var LABEL_LANGS = ["zh-TW", "en", "ja", "id", "vi", "tl"];

  var LABELS = {
    "zh-TW": {
      weekly: "週計畫表",
      daily: "每日待辦",
      habit: "30 日習慣表",
      tracker: "喝水／起身／休息紀錄",
      coloring: "著色頁",
      weekOf: "這一週",
      date: "日期",
      notes: "筆記",
      todo: "待辦",
      habitName: "習慣",
      day: "日",
      water: "喝水",
      stand: "起身",
      rest: "休息",
      glasses: "杯",
      morning: "早上",
      afternoon: "下午",
      evening: "晚上",
      weekdays: ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"],
      weekdaysShort: ["一", "二", "三", "四", "五", "六", "日"],
      printFooter:
        "一般列印素材，不是醫療、教育或專業建議 · 僅供家庭與課堂使用 · 請勿轉售",
    },
    en: {
      weekly: "Weekly planner",
      daily: "Daily to-do",
      habit: "30-day habit tracker",
      tracker: "Water / stand-up / break tracker",
      coloring: "Coloring page",
      weekOf: "Week of",
      date: "Date",
      notes: "Notes",
      todo: "To-do",
      habitName: "Habit",
      day: "Day",
      water: "Water",
      stand: "Stand up",
      rest: "Break",
      glasses: "glasses",
      morning: "Morning",
      afternoon: "Afternoon",
      evening: "Evening",
      weekdays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      weekdaysShort: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      printFooter:
        "General printable material, not medical, educational or professional advice · Home & classroom use only · Do not resell",
    },
    ja: {
      weekly: "週間プランナー",
      daily: "一日のやること",
      habit: "30日習慣トラッカー",
      tracker: "水分・立ち上がり・休憩の記録",
      coloring: "ぬりえ",
      weekOf: "週の始まり",
      date: "日付",
      notes: "メモ",
      todo: "やること",
      habitName: "習慣",
      day: "日",
      water: "水分",
      stand: "立ち上がる",
      rest: "休憩",
      glasses: "杯",
      morning: "午前",
      afternoon: "午後",
      evening: "夜",
      weekdays: ["月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日", "日曜日"],
      weekdaysShort: ["月", "火", "水", "木", "金", "土", "日"],
      printFooter:
        "一般的な印刷用素材です。医療上、教育上、または専門的な助言ではありません · 家庭と授業での使用に限ります · 転売禁止",
    },
    id: {
      weekly: "Perencana mingguan",
      daily: "Daftar tugas harian",
      habit: "Pelacak kebiasaan 30 hari",
      tracker: "Catatan air / berdiri / istirahat",
      coloring: "Halaman mewarnai",
      weekOf: "Minggu mulai",
      date: "Tanggal",
      notes: "Catatan",
      todo: "Tugas",
      habitName: "Kebiasaan",
      day: "Hari",
      water: "Air",
      stand: "Berdiri",
      rest: "Istirahat",
      glasses: "gelas",
      morning: "Pagi",
      afternoon: "Siang",
      evening: "Malam",
      weekdays: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"],
      weekdaysShort: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
      printFooter:
        "Bahan cetak umum, bukan saran medis, pendidikan, atau profesional · Hanya untuk rumah dan kelas · Jangan dijual kembali",
    },
    vi: {
      weekly: "Kế hoạch tuần",
      daily: "Việc cần làm trong ngày",
      habit: "Bảng thói quen 30 ngày",
      tracker: "Theo dõi uống nước / đứng dậy / nghỉ",
      coloring: "Tranh tô màu",
      weekOf: "Tuần bắt đầu",
      date: "Ngày",
      notes: "Ghi chú",
      todo: "Việc cần làm",
      habitName: "Thói quen",
      day: "Ngày",
      water: "Nước",
      stand: "Đứng dậy",
      rest: "Nghỉ",
      glasses: "ly",
      morning: "Sáng",
      afternoon: "Chiều",
      evening: "Tối",
      weekdays: ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ Nhật"],
      weekdaysShort: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"],
      printFooter:
        "Tài liệu in thông thường, không phải lời khuyên y tế, giáo dục hay chuyên môn · Chỉ dùng tại nhà và lớp học · Không bán lại",
    },
    tl: {
      weekly: "Lingguhang planner",
      daily: "Pang-araw-araw na gagawin",
      habit: "30-araw na habit tracker",
      tracker: "Talaan ng tubig / tayo / pahinga",
      coloring: "Pahina ng pangkulay",
      weekOf: "Linggo simula",
      date: "Petsa",
      notes: "Mga tala",
      todo: "Gagawin",
      habitName: "Ugali",
      day: "Araw",
      water: "Tubig",
      stand: "Tumayo",
      rest: "Pahinga",
      glasses: "baso",
      morning: "Umaga",
      afternoon: "Hapon",
      evening: "Gabi",
      weekdays: ["Lunes", "Martes", "Miyerkules", "Huwebes", "Biyernes", "Sabado", "Linggo"],
      weekdaysShort: ["Lun", "Mar", "Miy", "Huw", "Biy", "Sab", "Lin"],
      printFooter:
        "Pangkalahatang printable, hindi medikal, pang-edukasyon, o propesyonal na payo · Para sa bahay at classroom lang · Huwag ibenta",
    },
  };

  var UI = {
    "zh-TW": {
      prefsCleared: "已清除偏好設定。",
      previewReady: "預覽已更新。確認後可列印或儲存成 PDF。",
      titleTooLong: "標題請少於 80 個字。",
    },
    en: {
      prefsCleared: "Preferences cleared.",
      previewReady: "Preview updated. Print or save as PDF when it looks right.",
      titleTooLong: "Please keep the title under 80 characters.",
    },
    ja: {
      prefsCleared: "設定を消去しました。",
      previewReady: "プレビューを更新しました。問題なければ印刷するか PDF として保存できます。",
      titleTooLong: "タイトルは 80 文字以内にしてください。",
    },
    id: {
      prefsCleared: "Preferensi dihapus.",
      previewReady: "Pratinjau diperbarui. Cetak atau simpan sebagai PDF jika sudah sesuai.",
      titleTooLong: "Judul paling banyak 80 karakter.",
    },
    vi: {
      prefsCleared: "Đã xóa tùy chọn.",
      previewReady: "Đã cập nhật bản xem trước. Khi ổn, hãy in hoặc lưu thành PDF.",
      titleTooLong: "Tiêu đề tối đa 80 ký tự.",
    },
    tl: {
      prefsCleared: "Na-clear ang mga preference.",
      previewReady: "Na-update ang preview. I-print o i-save bilang PDF kapag tama na.",
      titleTooLong: "Panatilihing wala pang 80 character ang pamagat.",
    },
  };

  function isLabelLang(lang) {
    return LABEL_LANGS.indexOf(lang) !== -1;
  }

  function getLabels(lang) {
    return LABELS[lang] || LABELS.en;
  }

  function getUi(lang) {
    return UI[lang] || UI.en;
  }

  root.PrintableI18n = {
    LABEL_LANGS: LABEL_LANGS,
    LABELS: LABELS,
    UI: UI,
    isLabelLang: isLabelLang,
    getLabels: getLabels,
    getUi: getUi,
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
