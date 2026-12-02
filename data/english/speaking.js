/* Speaking — pronunciation drills, functional phrases, role-plays, exam-style prompts and a quiz. */

window.PRONUNCIATION = [
  { id: "th", title: "/θ/ และ /ð/ (th)", tip: "คนไทยมักออกเป็น /t/ หรือ /d/ — วางปลายลิ้นแตะใต้ฟันหน้าบนเบาๆ แล้วเป่าลมออก (/θ/ ไม่มีเสียงในคอ, /ð/ มีเสียงในคอ)",
    items: ["I think three things are important.", "Thank you for this thoughtful gift.", "The weather is better than yesterday.", "Both of them breathe through their mouths."] },
  { id: "vw", title: "/v/ vs /w/", tip: "/v/ = ฟันบนแตะริมฝีปากล่าง (ไม่ใช่ ว.แหวน) ; /w/ = ห่อปาก ไม่ใช้ฟัน",
    items: ["Very few vegetables were wasted.", "We visited a village in the west.", "The virus was found in the water.", "We have a wonderful view of the valley."] },
  { id: "final", title: "Final consonants (เสียงท้ายคำ)", tip: "อย่าตัดเสียงท้าย! ออกเสียง s, z, d, t, k, ch, l ท้ายคำให้ชัด โดยเฉพาะ -s และ -ed",
    items: ["She likes books and watches films.", "He asked a question and helped me.", "The nurses checked the patients' charts.", "My friend's bag is on the desk."] },
  { id: "rl", title: "/r/ vs /l/", tip: "/l/ = ปลายลิ้นแตะปุ่มเหงือก ; /r/ = ม้วนลิ้นขึ้นแต่ไม่แตะเพดาน",
    items: ["The road is long and really rough.", "Please collect the correct results.", "Learning a language requires practice.", "The library is right around the corner."] },
  { id: "cluster", title: "Consonant clusters (พยัญชนะควบ)", tip: "อย่าเติมสระแทรกระหว่างพยัญชนะ เช่น street ≠ 'สะ-ตรีท'",
    items: ["The street was crowded with students.", "Scientists study strange structures.", "She explained the problem clearly.", "Strong spring winds spread quickly."] },
  { id: "stress", title: "Word stress (การลงน้ำหนัก)", tip: "พยางค์ที่ลงน้ำหนักจะดังกว่า ยาวกว่า และสูงกว่า — ตัวพิมพ์ใหญ่ = พยางค์ที่เน้น",
    items: ["PHOtograph, phoTOgrapher, photoGRAphic", "eCOnomy, ecoNOmic", "deVElop, deVElopment", "Please REcord the lecture. (noun: a REcord / verb: to reCORD)"] ,
    note: "ประโยคสุดท้าย: 'Please reCORD the lecture.' เป็นกริยา จึงเน้นพยางค์ที่ 2 — a REcord (นาม) เน้นพยางค์แรก" },
  { id: "intonation", title: "Intonation (เสียงขึ้น-ลง)", tip: "Wh-questions ปกติเสียงตกท้าย ↘ ; Yes/No questions มักเสียงขึ้นท้าย ↗ ; การไล่รายการ ขึ้น-ขึ้น-ตก",
    items: ["Where do you live? ↘", "Do you live near here? ↗", "I bought apples, oranges and bananas. ↗ ↗ ↘", "That's amazing! ↘"] }
];

/* Functional phrases (from the study guide's Speaking list) */
window.FUNCTIONS = [
  { f: "Greetings & Introductions", th: "ทักทาย/แนะนำตัว", p: ["Nice to meet you.", "Let me introduce myself. I'm...", "I'd like you to meet my friend, ...", "How's it going? (informal)"] },
  { f: "Asking for & Giving Information", th: "ถามและให้ข้อมูล", p: ["Could you tell me...?", "Do you happen to know...?", "I was wondering if you could tell me...", "As far as I know, ..."] },
  { f: "Asking for & Giving Directions", th: "ถาม/บอกทาง", p: ["Excuse me, how do I get to...?", "Go straight on / Turn left at the...", "It's opposite / next to / between...", "You can't miss it."] },
  { f: "Making Requests", th: "ขอร้อง", p: ["Could you...?", "Would you mind + V-ing...?", "Would it be possible to...?", "I'd be grateful if you could..."] },
  { f: "Giving Opinions", th: "แสดงความคิดเห็น", p: ["In my opinion, ...", "From my perspective, ...", "I'd argue that...", "It seems to me that..."] },
  { f: "Agreeing & Disagreeing", th: "เห็นด้วย/ไม่เห็นด้วย", p: ["I couldn't agree more.", "That's a good point, but...", "I see what you mean, however...", "I'm afraid I disagree."] },
  { f: "Giving Advice", th: "ให้คำแนะนำ", p: ["You should / ought to...", "If I were you, I'd...", "Why don't you...?", "It might be a good idea to..."] },
  { f: "Making Suggestions", th: "เสนอแนะ", p: ["How about + V-ing...?", "What about + V-ing...?", "Let's...", "Shall we...?"] },
  { f: "Making Invitations", th: "เชิญชวน", p: ["Would you like to...?", "Do you fancy + V-ing...? (British, informal)", "I'd love to, but I'm afraid I can't.", "That sounds great!"] },
  { f: "Expressing Feelings", th: "แสดงความรู้สึก", p: ["I'm really excited about...", "I'm a bit worried about...", "I was so relieved when...", "It's frustrating when..."] }
];

/* Role-plays: partner (app) speaks, user replies. "keys" = any of these phrases counts as using the right function. */
window.ROLEPLAYS = [
  { id: "intro", title: "Meeting a new classmate", turns: [
    { say: "Hi! I don't think we've met. I'm Alex.", sample: "Hi Alex, nice to meet you. I'm Mai.", keys: ["nice to meet you", "pleased to meet you", "i'm", "my name is"] },
    { say: "Nice to meet you too. Which class are you in?", sample: "I'm in the science class. How about you?", keys: ["i'm in", "i am in", "class"] },
    { say: "I'm in the same class! What do you want to study at university?", sample: "I'd like to study medicine because I want to help people.", keys: ["i'd like to", "i want to", "i would like to", "medicine", "study"] }
  ]},
  { id: "request", title: "Asking a teacher for help", turns: [
    { say: "Hello. How can I help you?", sample: "Excuse me, could you explain this grammar point again, please?", keys: ["could you", "would you", "can you", "please"] },
    { say: "Of course. Which part is confusing?", sample: "I don't understand when to use the present perfect.", keys: ["i don't understand", "i'm not sure", "confusing", "when to use"] },
    { say: "No problem. Would you like to come after class tomorrow?", sample: "Yes, that would be great. Thank you so much.", keys: ["that would be great", "thank you", "sounds good", "yes"] }
  ]},
  { id: "opinion", title: "Discussing an opinion", turns: [
    { say: "Do you think students should be allowed to use phones in class?", sample: "In my opinion, phones should be allowed only for learning activities.", keys: ["in my opinion", "i think", "i believe", "from my perspective", "personally"] },
    { say: "But don't you think phones are too distracting?", sample: "That's a good point, but teachers can set clear rules.", keys: ["that's a good point", "i see what you mean", "i agree", "i disagree", "but"] },
    { say: "So what would you suggest?", sample: "How about keeping phones in a box unless the teacher needs them?", keys: ["how about", "what about", "why don't", "i suggest", "we could", "let's"] }
  ]},
  { id: "advice", title: "Giving advice to a stressed friend", turns: [
    { say: "I'm so stressed about the exams. I can't sleep at all.", sample: "Oh no, I'm sorry to hear that. Have you tried making a study plan?", keys: ["sorry to hear", "oh no", "that sounds", "have you tried"] },
    { say: "Not really. I just study all night.", sample: "If I were you, I'd get more sleep. You'll remember more.", keys: ["if i were you", "you should", "why don't you", "it might be a good idea"] },
    { say: "Maybe you're right. Do you want to study together this weekend?", sample: "I'd love to! How about Saturday afternoon at the library?", keys: ["i'd love to", "sure", "sounds great", "how about", "yes"] }
  ]},
  { id: "clinic", title: "At the clinic (patient)", turns: [
    { say: "Good afternoon. What seems to be the problem?", sample: "I've had a sore throat and a fever since yesterday.", keys: ["i've had", "i have", "since", "fever", "sore throat", "headache", "cough"] },
    { say: "I see. Are you allergic to any medicine?", sample: "No, I'm not allergic to anything, as far as I know.", keys: ["no", "yes", "allergic", "as far as i know"] },
    { say: "Okay. Please take this medicine three times a day after meals.", sample: "Thank you, doctor. Should I come back if I don't feel better?", keys: ["thank you", "should i", "could you", "how long"] }
  ]}
];

/* Exam-style long turn prompts (1 minute). */
window.SPEAK_PROMPTS = [
  { t: "Describe a person who inspires you. Who are they, what do they do, and why do they inspire you?", lv: "B1" },
  { t: "Some people think students should wear school uniforms. What is your opinion? Give reasons and examples.", lv: "B1–B2" },
  { t: "Talk about the advantages and disadvantages of online learning.", lv: "B2" },
  { t: "Why do you want to study medicine (or your dream subject)? What qualities does a good doctor need?", lv: "B2" },
  { t: "Should governments tax sugary drinks to reduce obesity? Discuss both sides and give your view.", lv: "B2–C1" },
  { t: "How has technology changed the way young people communicate? Is this change mostly positive or negative?", lv: "B2–C1" }
];

/* Speaking quiz: stress + choosing the appropriate response. */
window.SPEAK_QUIZ = [
  { q: "Which syllable is stressed in \"photographer\"?", o: ["PHO-tog-ra-pher", "pho-TOG-ra-pher", "pho-tog-RA-pher", "pho-tog-ra-PHER"], a: 1, e: "pho-TOG-ra-pher (พยางค์ที่ 2)" },
  { q: "Which syllable is stressed in \"economic\"?", o: ["EC-o-nom-ic", "ec-O-nom-ic", "ec-o-NOM-ic", "ec-o-nom-IC"], a: 2, e: "ec-o-NOM-ic (พยางค์ที่ 3) — ต่างจาก e-CON-o-my" },
  { q: "Which word is stressed on the FIRST syllable?", o: ["hotel", "comfortable", "develop", "important"], a: 1, e: "COM-for-ta-ble ; ho-TEL, de-VEL-op, im-POR-tant" },
  { q: "Which syllable is stressed in \"information\"?", o: ["IN-for-ma-tion", "in-FOR-ma-tion", "in-for-MA-tion", "in-for-ma-TION"], a: 2, e: "คำที่ลงท้าย -tion มักเน้นพยางค์ก่อน -tion: in-for-MA-tion" },
  { q: "\"Would you mind opening the window?\" — Which reply means YES, I'll do it?", o: ["Yes, I would.", "Not at all.", "Yes, I mind.", "I'd rather not."], a: 1, e: "mind = รังเกียจ → 'Not at all' = ไม่รังเกียจเลย (ยินดีทำ)" },
  { q: "Your friend says: \"I failed my driving test.\" The most appropriate reply is:", o: ["Congratulations!", "Oh no, I'm sorry to hear that.", "That's a good point.", "You're welcome."], a: 1, e: "แสดงความเห็นใจ → I'm sorry to hear that" },
  { q: "Which is the most polite way to ask your teacher for an extension?", o: ["Give me more time.", "I want more time.", "I was wondering if I could have a few more days to finish the essay.", "More time, OK?"], a: 2, e: "I was wondering if... เป็นรูปแบบสุภาพ/ทางการ" },
  { q: "Someone says \"Thank you so much for your help!\" You reply:", o: ["Yes, thank you.", "You're welcome. / No problem.", "Sorry.", "I agree."], a: 1, e: "ตอบรับคำขอบคุณ → You're welcome / No problem / My pleasure" },
  { q: "Which phrase is used to DISAGREE politely?", o: ["I couldn't agree more.", "Exactly!", "I see what you mean, but I'm not sure that's true.", "That's absolutely right."], a: 2, e: "ยอมรับมุมมองก่อนแล้วค่อยแย้ง = disagree อย่างสุภาพ ; I couldn't agree more = เห็นด้วยที่สุด" },
  { q: "The noun \"record\" (e.g. a world record) is stressed on ______.", o: ["the first syllable: RE-cord", "the second syllable: re-CORD"], a: 0, e: "นาม REcord / กริยา reCORD (เช่นเดียวกับ PREsent / preSENT)" }
];
