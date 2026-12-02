/* Transitions / Linking words — based on the user's own notes, checked and corrected.
   "fixes" lists what was changed from the original notes and why. */

window.TRANSITIONS = {
  groups: [
    { type: "argue", th: "แต่อย่างไรก็ตาม (ขัดแย้ง/ยอมรับแต่...)", items: ["However", "Nevertheless", "Nonetheless", "Still", "That said", "Be that as it may", "In any case", "Even so"],
      note: "ใช้ขึ้นต้นประโยคใหม่ ตามด้วย comma: \"The test was hard. However, most students passed.\"" },
    { type: "argue", th: "ยอมรับว่า... (แล้วค่อยแย้ง)", items: ["Granted", "Admittedly"],
      note: "ใช้ยอมรับจุดอ่อนของฝั่งตัวเองก่อนแย้งกลับ: \"Admittedly, the drug is expensive. However, it saves lives.\"" },
    { type: "argue", th: "ในทางกลับกัน / contrast", items: ["On the other hand", "In contrast / By contrast", "Conversely", "From another angle", "On the flip side"],
      note: "On the flip side เป็นภาษาค่อนข้างไม่เป็นทางการ — ในเรียงความควรใช้ On the other hand / In contrast" },
    { type: "argue", th: "ตรงกันข้าม (ปฏิเสธสิ่งที่เพิ่งพูด)", items: ["On the contrary"],
      note: "ไม่เหมือน On the other hand! ใช้ปฏิเสธความคิดก่อนหน้าว่า 'ไม่จริงเลย ความจริงคือ...': \"The exam wasn't easy. On the contrary, it was the hardest one this year.\"" },
    { type: "argue", th: "แทนที่จะเป็นอย่างนั้น", items: ["Rather", "Instead"], note: "\"He didn't take a taxi. Instead, he walked.\"" },
    { type: "argue", th: "โดยไม่คำนึงถึง", items: ["Regardless"], note: "ใช้เดี่ยวๆ ท้ายประโยคได้ หรือ regardless of + noun: \"regardless of the cost\"" },
    { type: "argue", th: "ในความเป็นจริง (ประโยค 1 = ความเชื่อ, ประโยค 2 = ความจริง)", items: ["In reality", "Actually", "As it turns out"], note: "\"Many people think sugar makes children hyperactive. In reality, studies have found little evidence for this.\"" },
    { type: "argue", th: "อีกทางเลือกหนึ่ง", items: ["Alternatively"], note: "" },

    { type: "support", th: "ยกตัวอย่าง", items: ["For example", "For instance", "To illustrate", "To demonstrate"], note: "" },
    { type: "support", th: "โดยเฉพาะ", items: ["In particular", "Particularly", "Specifically", "Especially"], note: "Especially/Particularly มักวางกลางประโยคหน้าสิ่งที่เน้น: \"...especially in cities.\" ไม่ควรเริ่มประโยคเดี่ยวๆ ด้วย Especially," },
    { type: "support", th: "กล่าวอีกอย่างคือ", items: ["In other words", "That is (to say)"], note: "" },
    { type: "support", th: "เหมาะสมแล้ว", items: ["Fittingly"], note: "" },
    { type: "support", th: "ดังนั้น (ผลลัพธ์)", items: ["Therefore", "Thus", "Hence", "Consequently", "Accordingly", "As a result", "For this reason", "In view of this/that", "In light of this", "In doing so / In so doing", "In turn"],
      note: "Thereby ปกติไม่ขึ้นต้นประโยค ใช้กลางประโยค + V-ing: \"Exercise strengthens the heart, thereby reducing the risk of disease.\"" },
    { type: "support", th: "เหมือนกัน / ในทำนองเดียวกัน", items: ["Similarly", "Likewise", "In the same way", "In the same manner", "By the same token", "In parallel", "Along the same lines", "Correspondingly", "Equally"],
      note: "\"Just as\" เป็นคำเชื่อมอนุประโยค ต้องมีสองส่วน: \"Just as plants need sunlight, people need sleep.\"" },
    { type: "support", th: "ยิ่งไปกว่านั้น (เพิ่มข้อมูลใหม่)", items: ["Furthermore", "Moreover", "In addition", "What's more", "Besides", "Also", "On top of that", "As well", "To add to this", "Not to mention", "Beyond that", "Plus"],
      note: "ระดับภาษา: Furthermore/Moreover/In addition = ทางการ ; What's more/On top of that/Plus = ไม่ค่อยทางการ ; As well มักไว้ท้ายประโยค" },
    { type: "support", th: "ที่จริงแล้ว (เพิ่ม/เน้นข้อมูลให้หนักแน่นกว่าเดิม)", items: ["In fact", "Indeed", "To be exact", "To be precise"], note: "\"The course is popular. In fact, it is full every year.\"" },
    { type: "support", th: "เพื่อเป้าหมายนั้น (ประโยค 1 = เป้าหมาย, ประโยค 2 = สิ่งที่ทำ)", items: ["To this end", "With this in mind"], note: "\"I want to study medicine. To this end, I study biology every day.\"" },

    { type: "order", th: "อันดับแรก", items: ["Firstly / First", "To begin with", "In the first place", "Initially"], note: "Initially = 'ตอนแรก' (เวลา) เช่น Initially, I found it hard." },
    { type: "order", th: "ต่อมา", items: ["Secondly", "Next", "Then", "Later", "Subsequently"], note: "" },
    { type: "order", th: "สุดท้าย (ข้อสุดท้ายในการเรียงลำดับ)", items: ["Finally", "Lastly"], note: "" },
    { type: "order", th: "ในที่สุด (หลังจากเวลาผ่านไปนาน)", items: ["Eventually", "Ultimately", "At last", "At length"],
      note: "At last = ในที่สุด (หลังรอคอยมานาน มีความรู้สึกโล่งใจ) — ห้ามใช้ At last เพื่อบอก 'ข้อสุดท้าย' ในเรียงความ ใช้ Finally/Lastly แทน" },
    { type: "order", th: "เปรียบเทียบ", items: ["By comparison", "In comparison", "Compared with/to + noun", "In relation to + noun"], note: "In relation to / Compared with เป็นบุพบทวลี ต้องมีคำนามตาม" },
    { type: "order", th: "แน่นอน", items: ["Of course", "Certainly", "Definitely", "Absolutely"], note: "Absolutely/Definitely ใช้ในการพูดมากกว่าเรียงความทางการ" },
    { type: "order", th: "สรุป", items: ["In conclusion", "To sum up", "In summary", "Overall", "All in all"], note: "" },

    { type: "time", th: "ทุกวันนี้", items: ["Today", "In the present day", "Currently", "These days", "In modern times", "At present", "As of now"], note: "" },
    { type: "time", th: "ก่อนหน้านี้", items: ["Previously", "Earlier", "Formerly"], note: "" },
    { type: "time", th: "บอกความถี่", items: ["Always", "Usually", "Often", "Sometimes", "Rarely", "Seldom", "Never"], note: "เป็น adverbs of frequency ปกติวางหน้ากริยาแท้/หลัง verb to be" },
    { type: "time", th: "ในขณะเดียวกัน / ในเวลาเดียวกัน", items: ["Simultaneously", "At the same time", "Concurrently", "Meanwhile"],
      note: "At the same time ยังใช้ในความหมาย 'แต่ในอีกแง่หนึ่ง' ได้ด้วย" },
    { type: "time", th: "บังเอิญ (by chance)", items: ["Coincidentally"], note: "ย้ายมาจากหมวด 'ในขณะเดียวกัน' — Coincidentally แปลว่า 'โดยบังเอิญ' ไม่ได้แปลว่า 'ในเวลาเดียวกัน'" }
  ],

  fixes: [
    { from: "In any cases", to: "In any case", why: "สำนวนนี้ใช้ case เป็นเอกพจน์เสมอ" },
    { from: "In the view of that", to: "In view of that / In view of this", why: "สำนวนที่ถูกไม่มี the" },
    { from: "On another angle", to: "From another angle / From another perspective", why: "ใช้บุพบท from กับ angle/perspective" },
    { from: "Opposingly", to: "(ตัดออก) ใช้ Conversely / In contrast แทน", why: "ไม่ใช่คำเชื่อมมาตรฐาน ไม่พบในพจนานุกรมหลักในความหมายนี้" },
    { from: "Coincidentally (ในหมวดในขณะเดียวกัน)", to: "ย้ายไปหมวด 'บังเอิญ'", why: "Coincidentally = โดยบังเอิญ ไม่ใช่ at the same time" },
    { from: "Thereby (ในหมวดดังนั้น เหมือน Therefore)", to: "ใช้กลางประโยค + V-ing", why: "Therefore ขึ้นต้นประโยคได้ แต่ Thereby ปกติไม่ขึ้นต้นประโยค" },
    { from: "At last (หมวดสุดท้าย)", to: "แยกเป็น 'ในที่สุด (หลังรอคอย)'", why: "At last ใช้บอกเหตุการณ์ที่รอมานาน ไม่ใช้บอกข้อสุดท้ายในเรียงความ" },
    { from: "On the contrary (รวมกับ On the other hand)", to: "แยกหมวด", why: "On the contrary ใช้ปฏิเสธสิ่งที่เพิ่งพูด ส่วน On the other hand ใช้เทียบอีกด้านหนึ่งที่จริงทั้งคู่ — นักเรียนไทยใช้ผิดบ่อยมาก" },
    { from: "In juxtaposition", to: "(ตัดออกจากรายการหลัก)", why: "เป็นคำทางการและพบน้อยมากในการเป็นคำเชื่อมประโยค ใช้ By comparison / In contrast ปลอดภัยกว่า" },
    { from: "Although / Because (จากเอกสาร ChatGPT)", to: "เป็นคำสันธาน (conjunction) ไม่ใช่ sentence connector", why: "ต้องเชื่อมสองอนุประโยคในประโยคเดียว: 'Although it rained, we went out.' ห้ามใช้ 'Although, ...' แบบ However" }
  ],

  /* quiz: choose the best transition (one clearly correct answer) */
  quiz: [
    { q: "The medicine is expensive. ______, it is very effective.", o: ["However", "Therefore", "For example", "Similarly"], a: 0, e: "ประโยค 2 ขัดแย้งกับประโยค 1 → However" },
    { q: "Many students think the exam is easy. ______, the average score last year was only 42%.", o: ["Likewise", "In reality", "In addition", "For instance"], a: 1, e: "ความเชื่อ vs ความจริง → In reality" },
    { q: "Regular exercise lowers blood pressure, ______ reducing the risk of heart disease.", o: ["therefore", "thereby", "moreover", "however"], a: 1, e: "thereby + V-ing กลางประโยค (therefore ไม่ตามด้วย V-ing แบบนี้)" },
    { q: "\"Was the film boring?\" \"______, it was the most exciting film I've seen this year.\"", o: ["On the other hand", "On the contrary", "In addition", "Similarly"], a: 1, e: "ปฏิเสธสิ่งที่เพิ่งพูด → On the contrary" },
    { q: "Living in the city is convenient. ______, it can be noisy and polluted.", o: ["On the other hand", "On the contrary", "As a result", "To illustrate"], a: 0, e: "อีกด้านหนึ่งของเรื่องเดียวกัน (ทั้งสองข้อเป็นจริง) → On the other hand" },
    { q: "Sugar damages your teeth. ______, it can lead to weight gain.", o: ["Nevertheless", "Furthermore", "Instead", "Conversely"], a: 1, e: "เพิ่มข้อเสียอีกข้อ → Furthermore" },
    { q: "I want to get into medical school. ______, I practise biology questions every day.", o: ["To this end", "Regardless", "Coincidentally", "On the flip side"], a: 0, e: "ประโยค 1 = เป้าหมาย, ประโยค 2 = สิ่งที่ทำเพื่อเป้าหมาย → To this end" },
    { q: "Which sentence is correct?", o: ["Although, it was raining, we went out.", "Although it was raining, we went out.", "It was raining. Although we went out.", "It was raining, although, we went out."], a: 1, e: "Although เป็นคำสันธาน ต้องเชื่อมสองอนุประโยค และไม่มี comma ตามหลัง" },
    { q: "After waiting for three hours, the bus ______ arrived.", o: ["at last", "lastly", "firstly", "in conclusion"], a: 0, e: "รอนานแล้วในที่สุดก็มา → at last (lastly ใช้เรียงลำดับข้อสุดท้าย)" },
    { q: "The two scientists met at a conference. ______, they had both been born in the same small town.", o: ["Coincidentally", "Simultaneously", "Consequently", "Therefore"], a: 0, e: "เรื่องบังเอิญ → Coincidentally" },
    { q: "Fruit is good for you. ______, apples contain fibre and vitamin C.", o: ["For instance", "However", "Instead", "Nonetheless"], a: 0, e: "ยกตัวอย่าง → For instance" },
    { q: "He didn't apologise. ______, he blamed everyone else.", o: ["Instead", "Similarly", "In addition", "For example"], a: 0, e: "ทำสิ่งอื่นแทน → Instead" },
    { q: "Air pollution harms the lungs. ______, noise pollution can damage hearing.", o: ["Similarly", "On the contrary", "Rather", "Regardless"], a: 0, e: "ประเด็นคล้ายกัน → Similarly" },
    { q: "The road was icy. ______, there were many accidents.", o: ["Consequently", "Nonetheless", "Likewise", "Alternatively"], a: 0, e: "เหตุ → ผล → Consequently" },
    { q: "Which is the correct expression?", o: ["In any cases", "In any case", "In the any case", "On any case"], a: 1, e: "In any case (เอกพจน์)" }
  ]
};
