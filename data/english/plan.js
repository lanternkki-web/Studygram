/* Study plan + CEFR overview + notes on what was changed from the original (ChatGPT) study guide. */

window.CEFR = [
  { lv: "A1", name: "Beginner", d: "เข้าใจและใช้วลีพื้นฐานในชีวิตประจำวัน แนะนำตัวเองได้" },
  { lv: "A2", name: "Elementary", d: "สื่อสารเรื่องง่ายๆ ที่คุ้นเคย เช่น ครอบครัว การซื้อของ งาน" },
  { lv: "B1", name: "Intermediate", d: "เข้าใจใจความหลักของเรื่องคุ้นเคย รับมือสถานการณ์ส่วนใหญ่ตอนเดินทาง เล่าประสบการณ์และให้เหตุผลสั้นๆ ได้" },
  { lv: "B2", name: "Upper-intermediate", d: "เข้าใจใจความของข้อความซับซ้อน (รวมถึงเรื่องเชิงเทคนิคในสาขาตัวเอง) พูดคุยกับเจ้าของภาษาได้ค่อนข้างคล่อง เขียนอธิบายข้อดี-ข้อเสียได้ชัดเจน" },
  { lv: "C1", name: "Advanced", d: "เข้าใจข้อความยาวและยากหลากหลาย จับความหมายแฝงได้ ใช้ภาษาได้ยืดหยุ่นในทางสังคม การเรียน และการงาน" },
  { lv: "C2", name: "Proficiency", d: "เข้าใจแทบทุกอย่างที่อ่าน/ฟังได้อย่างง่ายดาย สื่อความได้ละเอียดแม่นยำมาก" }
];

window.PLAN = {
  intro: "แผน 8 สัปดาห์ (วันละ ~60 นาที) — ปรับจากเอกสารเดิม: เพิ่มการทบทวนแบบสะสม, ฝึกฟัง/พูดทุกวัน (ไม่ใช่รอไว้ท้ายสุด), และใช้ Longman 3000 เป็นฐานคำศัพท์ก่อนขยับไป B2–C1",
  daily: [
    ["10 นาที", "Vocabulary: ทบทวน flashcards คำที่ยังไม่จำ + เพิ่มคำใหม่ 10 คำ (จดลง GoodNotes พร้อมประโยคตัวอย่างของตัวเอง)"],
    ["15 นาที", "Grammar หรือ Reading ตามตารางสัปดาห์ แล้วทำ quiz ท้ายบท"],
    ["15 นาที", "Listening: ฟัง 1 บท (ฟังรอบแรกไม่ดู script) + Dictation 3 ประโยค"],
    ["10 นาที", "Speaking: shadowing 1 ชุด + role-play 1 เรื่อง"],
    ["10 นาที", "ทบทวน 'สมุดข้อผิด' (Mistakes) ในเว็บ"]
  ],
  weeks: [
    ["สัปดาห์ 1", "Parts of Speech + Tenses + Transitions (ของเราเอง) • Reading: Why Teenagers Need More Sleep • Pronunciation: th / v-w"],
    ["สัปดาห์ 2", "Subject–Verb Agreement + Articles • Vocab: Academic Verbs (ครึ่งแรก) • Listening: Appointment, Directions"],
    ["สัปดาห์ 3", "Passive Voice + Comparison • Vocab: Academic Verbs (ครึ่งหลัง) • Reading: Advertisement"],
    ["สัปดาห์ 4", "Conditionals + Gerunds & Infinitives • Vocab: Health & Medicine • Speaking: role-play ทั้งหมด • 🧪 Mixed Test รอบที่ 1"],
    ["สัปดาห์ 5", "Relative Clauses + Reduced Relative Clauses + Reported Speech • Vocab: Nouns & Adjectives • Reading: Antibiotic Resistance"],
    ["สัปดาห์ 6", "Modals (deduction) + Conjunctions vs Connectors • Vocab: Science & Research, Phrasal Verbs • Listening: Science project"],
    ["สัปดาห์ 7", "Inversion & Emphasis • Vocab: Society, Opinion & Argument • Reading: Phones, Placebo • Listening: Vaccines lecture"],
    ["สัปดาห์ 8", "ทบทวนทุกบท + ทำ Mixed Test ซ้ำจนได้ 85%+ • Speaking: Exam prompts วันละ 1 หัวข้อ"]
  ],
  changes: [
    "เอกสารเดิมจัด Although/Because เป็น 'คำเชื่อม' ร่วมกับ However/Therefore — แก้ให้ชัดว่า Although/Because เป็นคำสันธาน (conjunction) ใช้คนละแบบกับ sentence connector (ดูบท Conjunctions vs Connectors)",
    "เอกสารเดิมให้ฝึก Listening & Speaking เป็นลำดับสุดท้าย — แนะนำให้ฝึกทุกวันควบคู่ เพราะทักษะฟัง/พูดต้องใช้เวลาสะสม",
    "เพิ่มคำศัพท์ระดับ B2–C1 แยกหมวด (Academic / Health & Medicine / Science) ให้ตรงเป้าหมายสายแพทย์",
    "เพิ่ม Inversion, Modals of deduction ซึ่งเป็นไวยากรณ์ระดับ B2–C1 ที่เอกสารเดิมไม่ได้ลงรายละเอียด",
    "ตรวจและแก้โน้ต Transitions ของเรา 10 จุด (ดูกล่อง 'สิ่งที่แก้' ในหน้า Transitions)"
  ]
};
