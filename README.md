# Studygram 📚

คลังความรู้ส่วนตัวสำหรับเตรียมสอบ (เป้าหมาย MEDSI / ทุนต่างประเทศ)

**วิชา:** Math · Biology · Chemistry · **English** (มีเนื้อหาแล้ว) · Thai · Social Study · Physics

## English
| Part | มีอะไรบ้าง |
|---|---|
| Vocabulary | 7 decks (B1–C1): Academic Verbs, Nouns & Adjectives, Health & Medicine, Science & Research, Society & Environment, Opinion & Argument, Phrasal Verbs · Flashcards · Quiz · Word Formation · ฐานข้อมูล Longman Communication 3000 (ค้นหา/กรองความถี่ S1–W3) |
| Grammar | 14 บท แยกเป็น 71 หัวข้อย่อย — ทุกหัวข้อย่อยมีบทเรียนละเอียด + แบบฝึกหัด, ท้ายบทมีข้อสอบรวม |
| Reading | ทักษะการอ่าน 11 หัวข้อ + 5 บทอ่าน B1–C1 พร้อมคำถาม |
| Listening | บทสนทนา/ประกาศ/เลคเชอร์ (อ่านด้วยเสียงสังเคราะห์) + Dictation |
| Speaking | Shadowing ออกเสียง (เว็บฟังเสียงเราแล้วให้คะแนน) · Role-play · Long turn 1 นาที · Useful phrases · Quiz |
| Transitions | โน้ตคำเชื่อม (ตรวจแก้แล้ว) + quiz |
| Mixed Test / สมุดข้อผิด | สุ่มข้อสอบรวม · เก็บข้อที่ตอบผิดไว้ทบทวน |

## โครงสร้างไฟล์ (แบบ database)
```
index.html          หน้าเว็บ (single-page app)
css/style.css
js/app.js           หน้าต่างๆ + ระบบข้อสอบ
js/speech.js        อ่านออกเสียง (Text-to-Speech) + ฟังเสียงพูด (Speech Recognition)
data/english/*.js   เนื้อหาทั้งหมด — แก้/เพิ่มคำศัพท์หรือข้อสอบได้ที่นี่
```
เพิ่มวิชาอื่น: สร้าง `data/<subject>/` แล้วเพิ่มหน้าใน `js/app.js`

## ใช้งาน
เปิดผ่าน GitHub Pages (Settings → Pages → Deploy from branch `main` / root) หรือเปิด `index.html` ในเบราว์เซอร์
- ฟังเสียงพูด (ไมโครโฟน): Safari บน iPad/iPhone (เปิด Siri & Dictation) หรือ Chrome บนคอม/Android
- ความคืบหน้าเก็บใน localStorage ของเครื่อง — ใช้ปุ่ม backup ที่หน้าแรกเพื่อย้ายเครื่อง
