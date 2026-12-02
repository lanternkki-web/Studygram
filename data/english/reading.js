/* Reading — skills notes + original passages written for Studygram.
   Facts in the passages are general, well-established information (no invented statistics). */

window.READING_SKILLS = [
  ["Skimming", "อ่านเร็วเพื่อจับใจความรวม — อ่านชื่อเรื่อง ประโยคแรก/สุดท้ายของแต่ละย่อหน้า"],
  ["Scanning", "กวาดตาหาข้อมูลเฉพาะ เช่น ตัวเลข ชื่อ วันที่ คำสำคัญจากโจทย์"],
  ["Main Idea", "ใจความสำคัญของทั้งเรื่อง/ย่อหน้า — ต้องไม่กว้างเกินและไม่แคบเกิน"],
  ["Supporting Details", "รายละเอียดสนับสนุน: ตัวอย่าง เหตุผล สถิติ"],
  ["Inference", "อนุมาน: สิ่งที่ไม่ได้เขียนตรงๆ แต่สรุปได้อย่างมีเหตุผลจากเนื้อหา (ห้ามใช้ความรู้นอกเรื่องมาตอบ)"],
  ["Context Clues", "เดาความหมายจากบริบท: คำนิยาม ตัวอย่าง คำตรงข้าม คำเหมือนที่อยู่รอบๆ"],
  ["Reference", "คำอ้างอิง (it, they, this, which) — ย้อนกลับไปหาคำนามที่ใกล้และสอดคล้องกันทั้งพจน์และความหมาย"],
  ["Author's Purpose", "จุดประสงค์: to inform / to persuade / to entertain / to warn / to compare / to explain"],
  ["Tone & Attitude", "น้ำเสียง: neutral, critical, optimistic, concerned, humorous, sarcastic — ดูจากคำคุณศัพท์/กริยาวิเศษณ์ที่ผู้เขียนเลือกใช้"],
  ["Fact vs Opinion", "Fact = พิสูจน์ได้ ; Opinion = มีคำแสดงความเห็น เช่น should, best, I believe, terrible"],
  ["Text Structure", "โครงสร้าง: cause–effect, problem–solution, compare–contrast, chronological, classification"]
];

window.READING = [
  {
    id: "sleep", title: "Why Teenagers Need More Sleep", level: "B1", type: "Informational text",
    paras: [
      "Many parents complain that their teenage children stay up late at night and find it almost impossible to get up in the morning. It is easy to assume that teenagers are simply lazy. However, scientists have found that there is a biological reason for this behaviour.",
      "During puberty, the body's internal clock, known as the circadian rhythm, changes. The brain begins to release melatonin, the hormone that makes us feel sleepy, later in the evening than it did in childhood. As a result, many teenagers do not feel tired until around 11 p.m. or even later.",
      "The problem is that school usually starts early. Sleep experts recommend that teenagers get between eight and ten hours of sleep every night, but many get far less than this. Over time, this lack of sleep can affect their memory, mood and ability to concentrate. It may also make them more likely to have accidents.",
      "Some schools in other countries have tried starting classes later in the morning. In several of these schools, teachers reported that students were more alert in class. Of course, changing school times is not always easy. Meanwhile, experts advise teenagers to keep a regular sleep schedule and to avoid using phones and computers just before bed, because the light from screens can make it harder to fall asleep."
    ],
    qs: [
      { t: "Main idea", q: "What is the passage mainly about?", o: ["Why teenagers are lazier than children", "The biological reasons behind teenagers' sleep patterns and their effects", "How to choose the best time to start school", "The dangers of using phones"], a: 1, e: "ทั้งเรื่องพูดถึงสาเหตุทางชีววิทยาที่ทำให้วัยรุ่นนอนดึก + ผลกระทบ + วิธีแก้ (ตัวเลือกอื่นแคบเกินหรือผิด)" },
      { t: "Detail", q: "According to paragraph 2, what changes during puberty?", o: ["The amount of homework", "The time when the brain releases melatonin", "The number of hours teenagers need", "Teenagers' interest in school"], a: 1, e: "ย่อหน้า 2: the brain begins to release melatonin ... later in the evening" },
      { t: "Vocabulary in context", q: "The word \"alert\" in paragraph 4 is closest in meaning to ______.", o: ["worried", "awake and paying attention", "angry", "tired"], a: 1, e: "บริบท: เริ่มเรียนสายขึ้น → นักเรียน 'ตื่นตัว' มากขึ้นในห้อง" },
      { t: "Reference", q: "In paragraph 3, the word \"this\" in \"far less than this\" refers to ______.", o: ["school", "eight to ten hours of sleep", "sleep experts", "every night"], a: 1, e: "far less than this = น้อยกว่า 8–10 ชั่วโมงที่แนะนำ" },
      { t: "Inference", q: "What can be inferred from the passage?", o: ["All schools should start at 10 a.m.", "Teenagers who go to bed late are not necessarily lazy.", "Melatonin is harmful to teenagers.", "Teachers dislike later start times."], a: 1, e: "ย่อหน้า 1 บอกว่าคนมักคิดว่าวัยรุ่นขี้เกียจ แต่มีเหตุผลทางชีววิทยา → ไม่จำเป็นต้องขี้เกียจ" },
      { t: "Detail", q: "Why does the writer advise avoiding screens before bed?", o: ["Screens are bad for the eyes.", "Light from screens can make it harder to fall asleep.", "Phones are expensive.", "Teachers do not allow it."], a: 1, e: "ประโยคสุดท้าย: the light from screens can make it harder to fall asleep" },
      { t: "Purpose", q: "The writer's main purpose is to ______.", o: ["entertain readers with a funny story", "inform readers about a scientific explanation", "sell a product", "criticise teachers"], a: 1, e: "บทความให้ข้อมูลเชิงวิทยาศาสตร์ → to inform" }
    ]
  },
  {
    id: "antibiotics", title: "The Rise of Antibiotic Resistance", level: "B2", type: "Academic article",
    paras: [
      "When Alexander Fleming discovered penicillin in 1928, he could not have predicted how dramatically it would change medicine. Infections that had once been fatal, such as pneumonia and infected wounds, could suddenly be treated with a simple course of tablets. Antibiotics have since saved millions of lives.",
      "Yet Fleming himself warned that bacteria could become resistant to these drugs, and his warning has proved accurate. Antibiotic resistance occurs when bacteria change in ways that allow them to survive the medicines designed to kill them. Each time an antibiotic is used, the most vulnerable bacteria die, while those with resistant traits may survive and multiply. Over many generations, resistant strains can become dominant.",
      "Human behaviour has accelerated this natural process. Antibiotics are often taken when they are not needed — for example, for colds and flu, which are caused by viruses rather than bacteria. Antibiotics have no effect on viruses. Furthermore, some patients stop taking their medicine as soon as they feel better instead of completing the course prescribed by their doctor. In agriculture, antibiotics have also been widely used in farm animals.",
      "The World Health Organization considers antimicrobial resistance one of the most serious threats to global public health. If the problem is not tackled, routine operations and minor injuries could once again become life-threatening. Addressing it will require action at every level: doctors prescribing more carefully, patients following instructions, and scientists developing new drugs. Ultimately, the effectiveness of antibiotics is a shared resource that must be protected."
    ],
    qs: [
      { t: "Main idea", q: "Which statement best expresses the main idea of the passage?", o: ["Fleming was the greatest scientist of the 20th century.", "Antibiotic resistance is a growing problem, partly caused by human behaviour, that requires shared action.", "Farmers should stop raising animals.", "Viruses are more dangerous than bacteria."], a: 1, e: "ครอบคลุมทั้งสาเหตุ (พฤติกรรมมนุษย์) และทางแก้ (ทุกระดับ) — ตัวเลือกอื่นแคบหรือไม่ได้กล่าว" },
      { t: "Vocabulary in context", q: "The word \"accelerated\" in paragraph 3 is closest in meaning to ______.", o: ["slowed down", "sped up", "prevented", "explained"], a: 1, e: "พฤติกรรมมนุษย์ทำให้กระบวนการธรรมชาติ 'เร็วขึ้น'" },
      { t: "Detail", q: "Why is taking antibiotics for a cold not useful?", o: ["Colds are caused by viruses, and antibiotics do not affect viruses.", "Colds disappear in one day.", "Antibiotics are too expensive.", "Doctors are not allowed to prescribe them."], a: 0, e: "ย่อหน้า 3: colds and flu are caused by viruses... Antibiotics have no effect on viruses" },
      { t: "Reference", q: "In paragraph 2, \"those\" in \"those with resistant traits\" refers to ______.", o: ["medicines", "bacteria", "generations", "doctors"], a: 1, e: "เทียบกับ 'the most vulnerable bacteria' → those = bacteria" },
      { t: "Inference", q: "What does the writer suggest about Fleming?", o: ["He did not understand bacteria.", "He was aware of the risk of resistance early on.", "He opposed the use of penicillin.", "He worked in agriculture."], a: 1, e: "ย่อหน้า 2: Fleming himself warned that bacteria could become resistant" },
      { t: "Detail", q: "According to the passage, what could happen if resistance is not tackled?", o: ["Viruses will disappear.", "Simple operations could become dangerous again.", "Penicillin will become cheaper.", "Farm animals will stop getting sick."], a: 1, e: "ย่อหน้า 4: routine operations and minor injuries could once again become life-threatening" },
      { t: "Text structure", q: "How is paragraph 2 mainly organised?", o: ["Compare and contrast", "Problem and solution", "Explaining a process step by step (cause and effect)", "A personal story"], a: 2, e: "อธิบายกลไกการดื้อยาเป็นขั้นตอน: ใช้ยา → ตัวอ่อนแอตาย → ตัวดื้อรอดและเพิ่มจำนวน" },
      { t: "Tone", q: "The writer's tone in the final paragraph is best described as ______.", o: ["humorous", "concerned but constructive", "angry", "indifferent"], a: 1, e: "แสดงความกังวล (serious threats) แต่เสนอทางแก้ (action at every level)" }
    ]
  },
  {
    id: "camp", title: "Advertisement: Young Medics Summer Camp", level: "B1–B2", type: "Advertisement",
    paras: [
      "YOUNG MEDICS SUMMER CAMP — Have you ever wondered what it is really like to work in a hospital? Join our five-day camp for students aged 15–18 and find out!",
      "What's included: hands-on workshops in basic first aid and CPR, talks by doctors, nurses and pharmacists, a guided tour of a teaching hospital's simulation centre, and a session on how to prepare for medical school interviews.",
      "Dates: 6–10 April. Places are limited to 40 students. Applications close on 15 March or when all places are filled, whichever comes first. Lunch is provided each day; accommodation is not included.",
      "How to apply: complete the online form and upload a short personal statement (maximum 300 words) explaining why you are interested in a career in healthcare. Students who apply before 1 March will receive a 10% discount. Please note that no previous medical knowledge is required."
    ],
    qs: [
      { t: "Purpose", q: "What is the main purpose of this text?", o: ["To report news about a hospital", "To persuade students to join a camp", "To explain how CPR works", "To review a medical school"], a: 1, e: "เป็นโฆษณาเชิญชวนให้สมัคร → to persuade/advertise" },
      { t: "Scanning", q: "How long does the camp last?", o: ["Three days", "Five days", "One week", "Ten days"], a: 1, e: "five-day camp (6–10 April)" },
      { t: "Detail", q: "Which of the following is NOT included in the camp?", o: ["Lunch", "Accommodation", "First aid workshops", "Interview preparation"], a: 1, e: "accommodation is not included" },
      { t: "Inference", q: "A student applies on 10 March, but all 40 places were filled on 5 March. What happens?", o: ["She gets a place with a discount.", "She probably cannot join because applications closed when places were filled.", "She gets a place without a discount.", "She can join if she writes 500 words."], a: 1, e: "Applications close on 15 March or when all places are filled, whichever comes first → ปิดตั้งแต่ 5 มี.ค." },
      { t: "Detail", q: "Who can get a 10% discount?", o: ["Students aged 15", "Students who apply before 1 March", "Students with medical knowledge", "The first 10 students"], a: 1, e: "Students who apply before 1 March will receive a 10% discount" },
      { t: "Vocabulary in context", q: "\"whichever comes first\" means ______.", o: ["the later of the two dates", "the earlier of the two events", "both conditions together", "neither condition"], a: 1, e: "แล้วแต่ว่าอะไรเกิดก่อน" }
    ]
  },
  {
    id: "phones", title: "Opinion: Should Schools Ban Smartphones?", level: "B2", type: "Opinion article",
    paras: [
      "Walk into almost any secondary school during break time and you will see the same scene: rows of students staring silently at their screens. In my view, this is a worrying sign, and schools would be right to restrict phones during the school day.",
      "Supporters of smartphones in school argue that phones are useful learning tools. Students can look up information instantly, use dictionary apps and contact their parents in an emergency. Admittedly, these are genuine advantages. Nevertheless, most of these tasks can be done with school computers or a phone kept in a locker until home time.",
      "The disadvantages, on the other hand, are hard to ignore. Notifications constantly interrupt concentration, and many teachers say that students find it harder to focus on a single task for long. Several countries, including France and the Netherlands, have introduced national rules limiting phone use in schools. Furthermore, break time used to be a chance to talk, play and make friends face to face — something that no app can replace.",
      "A complete ban may seem extreme, and enforcing it would not be simple. Still, a clear policy — phones switched off and stored away during lessons and breaks — would, I believe, give students back something valuable: their attention."
    ],
    qs: [
      { t: "Main idea", q: "What is the writer's main argument?", o: ["Phones are the best learning tool.", "Schools should restrict smartphone use during the school day.", "Parents should buy cheaper phones.", "Break time should be cancelled."], a: 1, e: "ย่อหน้า 1: schools would be right to restrict phones + ย่อหน้าสุดท้ายย้ำ" },
      { t: "Fact vs opinion", q: "Which of the following is a FACT rather than an opinion?", o: ["This is a worrying sign.", "Several countries have introduced national rules limiting phone use in schools.", "No app can replace face-to-face friendship.", "A clear policy would give students back their attention."], a: 1, e: "เป็นข้อมูลที่ตรวจสอบได้ (ฝรั่งเศสและเนเธอร์แลนด์มีกฎจำกัดมือถือในโรงเรียน) ส่วนข้ออื่นมีคำแสดงความเห็น" },
      { t: "Structure", q: "In paragraph 2, why does the writer use \"Admittedly\"?", o: ["To introduce a new topic", "To accept a point from the other side before arguing against it", "To give an example", "To conclude the essay"], a: 1, e: "Admittedly = ยอมรับข้อดีของฝ่ายตรงข้าม แล้วแย้งด้วย Nevertheless" },
      { t: "Vocabulary in context", q: "The word \"enforcing\" in paragraph 4 is closest in meaning to ______.", o: ["making people obey a rule", "removing a rule", "writing a rule", "breaking a rule"], a: 0, e: "enforce a ban = บังคับใช้ให้คนปฏิบัติตาม" },
      { t: "Tone", q: "The writer's attitude towards smartphones in school is ______.", o: ["completely neutral", "critical but balanced", "extremely positive", "humorous"], a: 1, e: "วิจารณ์ (worrying sign) แต่ยอมรับข้อดีและยอมรับว่าการแบนทั้งหมดอาจสุดโต่ง" },
      { t: "Inference", q: "What would the writer most likely support?", o: ["Students using phones freely during lessons", "Students keeping phones in lockers during school hours", "Banning all computers in school", "Giving every student a new phone"], a: 1, e: "ย่อหน้า 2–4: phone kept in a locker / phones switched off and stored away" }
    ]
  },
  {
    id: "placebo", title: "The Power of the Placebo", level: "B2–C1", type: "Academic article",
    paras: [
      "A placebo is a treatment that contains no active ingredient — a sugar pill, for instance, or an injection of salt water. Logically, it should have no effect on a patient's condition. Remarkably, however, patients who receive placebos often report that they feel better. This phenomenon is known as the placebo effect.",
      "The placebo effect appears to be strongest for symptoms that are influenced by the brain, such as pain, nausea and fatigue. Researchers believe that a patient's expectations play a crucial role: if people believe that a treatment will help them, the brain may release natural chemicals that reduce the sensation of pain. Interestingly, factors such as the colour and price of a pill, or the warmth of the doctor, can also influence how strong the effect is.",
      "The placebo effect has a darker twin, called the nocebo effect. When patients expect a treatment to cause side effects, they may actually experience them, even if the pill they have taken is inactive. This is one reason why the way doctors communicate risks is so important.",
      "Because of the placebo effect, new medicines are usually tested in randomised controlled trials. In such trials, one group receives the real drug while another receives a placebo. Ideally, the trial is 'double-blind', meaning that neither the patients nor the researchers know who is receiving which treatment. Only if the drug performs significantly better than the placebo can it be considered effective. It is important to note, however, that placebos cannot cure diseases such as infections or cancer; their influence is mostly on how patients feel rather than on the underlying illness."
    ],
    qs: [
      { t: "Main idea", q: "What is the passage mainly about?", o: ["How to make sugar pills", "What the placebo effect is, how it works and why it matters in medical research", "Why doctors should only give placebos", "The history of cancer treatment"], a: 1, e: "ครอบคลุมนิยาม กลไก nocebo และการใช้ใน clinical trials" },
      { t: "Vocabulary in context", q: "The phrase \"darker twin\" in paragraph 3 suggests that the nocebo effect is ______.", o: ["a negative version of the placebo effect", "a more famous effect", "a treatment for twins", "an effect that only happens at night"], a: 0, e: "darker = ด้านลบ, twin = คู่ที่คล้ายกัน → ปรากฏการณ์คล้ายกันแต่ให้ผลเสีย" },
      { t: "Detail", q: "According to the passage, which symptom is the placebo effect likely to influence most?", o: ["A broken bone", "Pain", "A bacterial infection", "Cancer"], a: 1, e: "ย่อหน้า 2: strongest for symptoms such as pain, nausea and fatigue" },
      { t: "Detail", q: "In a double-blind trial, ______.", o: ["only the patients know which treatment they receive", "only the researchers know who receives the drug", "neither the patients nor the researchers know who receives which treatment", "everyone receives a placebo"], a: 2, e: "ย่อหน้า 4: neither the patients nor the researchers know" },
      { t: "Reference", q: "In paragraph 4, \"it\" in \"can it be considered effective\" refers to ______.", o: ["the placebo", "the drug", "the trial", "the group"], a: 1, e: "Only if the drug performs better... can it (the drug) be considered effective" },
      { t: "Inference", q: "Which statement would the writer most likely agree with?", o: ["Placebos can replace real medicine for infections.", "How a doctor talks to a patient can affect the patient's experience of treatment.", "Expensive pills are always better medicine.", "Clinical trials are unnecessary."], a: 1, e: "ย่อหน้า 2 (warmth of the doctor) และย่อหน้า 3 (the way doctors communicate risks)" },
      { t: "Purpose", q: "Why does the writer mention infections and cancer in the last sentence?", o: ["To show that placebos have limits", "To give examples of successful placebo treatment", "To criticise doctors", "To introduce a new topic"], a: 0, e: "เน้นว่า placebo รักษาโรคที่ต้นเหตุไม่ได้ → แสดงข้อจำกัด" }
    ]
  }
];
