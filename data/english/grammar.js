/* Grammar lessons + quizzes. "html" fields are rendered as HTML.
   Each quiz item: q (question), o (options), a (index of correct option), e (explanation in Thai). */

window.GRAMMAR = [
  {
    id: "pos", title: "Parts of Speech", th: "ชนิดของคำ (พื้นฐานของทุกบท)", level: "A2–B2",
    html: `
<p>รู้ชนิดของคำ = รู้ว่าคำนั้น <b>วางตรงไหนในประโยคได้</b> และ <b>ต้องเติม suffix อะไร</b> — เป็นพื้นฐานของข้อสอบ Word Formation และ Error Identification</p>
<table class="tbl">
<tr><th>ชนิด</th><th>หน้าที่</th><th>ตัวอย่าง</th></tr>
<tr><td><b>Noun</b> (n.) คำนาม</td><td>ชื่อคน สัตว์ สิ่งของ สถานที่ ความคิด</td><td>doctor, Bangkok, cell, <i>health</i>, <i>knowledge</i></td></tr>
<tr><td><b>Pronoun</b> (pron.) คำสรรพนาม</td><td>ใช้แทนคำนาม</td><td>I, she, them, mine, itself, who, this</td></tr>
<tr><td><b>Verb</b> (v.) คำกริยา</td><td>แสดงการกระทำหรือสภาพ</td><td>run, analyse, become, <i>be</i>, <i>seem</i></td></tr>
<tr><td><b>Adjective</b> (adj.) คุณศัพท์</td><td>ขยายคำนาม/สรรพนาม</td><td>chronic, reliable, <i>healthy</i></td></tr>
<tr><td><b>Adverb</b> (adv.) กริยาวิเศษณ์</td><td>ขยายกริยา คุณศัพท์ adverb อื่น หรือทั้งประโยค</td><td>quickly, very, often, <i>however</i></td></tr>
<tr><td><b>Preposition</b> (prep.) บุพบท</td><td>บอกความสัมพันธ์ (ที่ เวลา ทิศทาง) — ตามด้วยนาม/V-ing</td><td>in, on, at, of, despite, because of</td></tr>
<tr><td><b>Conjunction</b> (conj.) สันธาน</td><td>เชื่อมคำ วลี หรืออนุประโยค</td><td>and, but, because, although, while</td></tr>
<tr><td><b>Interjection</b> (interj.) อุทาน</td><td>แสดงอารมณ์</td><td>Wow!, Oh!, Oops!</td></tr>
</table>
<p class="muted">พจนานุกรมสมัยใหม่ (รวม Longman และ Cambridge) แยก <b>Determiner</b> (a, an, the, this, some, every, my) ออกมาเป็นอีกชนิด — ในตำราไทยบางเล่มนับรวมไว้กับ adjective</p>

<h4>📍 ตำแหน่งในประโยค (ใช้เดาชนิดคำในข้อสอบ)</h4>
<ul>
<li><b>Noun</b>: หลัง a/an/the, this, my/his, some ; หลังบุพบท ; เป็นประธาน/กรรม — <i>the <b>development</b> of..., in <b>addition</b></i></li>
<li><b>Adjective</b>: หน้าคำนาม — <i>a <b>serious</b> problem</i> ; หลัง linking verbs (<b>be, become, seem, look, feel, sound, taste, smell, appear, remain, get</b>) — <i>The soup tastes <b>good</b>.</i> (✗ tastes well)</li>
<li><b>Adverb</b>: ขยายกริยา — <i>She speaks <b>clearly</b>.</i> ; หน้าคุณศัพท์ — <i><b>extremely</b> important</i> ; ต้นประโยค — <i><b>Fortunately</b>, ...</i></li>
<li><b>Verb</b>: หลังประธาน ; หลัง to / modal (to <b>analyse</b>, can <b>improve</b>)</li>
</ul>

<h4>🔤 Suffix บอกชนิดคำ</h4>
<table class="tbl">
<tr><th>ชนิด</th><th>Suffix ที่พบบ่อย</th><th>ตัวอย่าง</th></tr>
<tr><td>Noun</td><td>-tion/-sion, -ment, -ness, -ity, -ance/-ence, -ship, -ism, -er/-or/-ist (คน)</td><td>infection, treatment, illness, ability, importance, relationship, scientist</td></tr>
<tr><td>Adjective</td><td>-ful, -less, -ous, -ive, -al, -able/-ible, -ic, -y</td><td>harmful, useless, dangerous, effective, medical, reliable, toxic, healthy</td></tr>
<tr><td>Verb</td><td>-ise/-ize, -ify, -en, -ate</td><td>minimise, simplify, weaken, activate</td></tr>
<tr><td>Adverb</td><td>-ly (adj + ly)</td><td>rapidly, significantly</td></tr>
</table>

<h4>⚠️ กับดักที่ออกสอบบ่อย</h4>
<ul>
<li><b>ลงท้าย -ly แต่เป็น adjective</b>: friendly, lovely, lonely, likely, costly, elderly, lively — <i>a <b>friendly</b> nurse</i> (ถ้าจะใช้เป็น adverb: <i>in a friendly way</i>)</li>
<li><b>Adjective = Adverb รูปเดียวกัน</b>: fast, hard, late, early, daily — <i>He works <b>hard</b>.</i></li>
<li><b>-ly แล้วความหมายเปลี่ยน</b>: hardly = แทบจะไม่, lately = เร็วๆ นี้, nearly = เกือบ — <i>I <b>hardly</b> slept.</i> (แทบไม่ได้นอน)</li>
<li><b>good</b> (adj) vs <b>well</b> (adv) — <i>She is a <b>good</b> student. She studies <b>well</b>.</i> (แต่ <i>I feel well</i> = สุขภาพดี — well เป็น adj ได้ในความหมายนี้)</li>
<li><b>คำเดียวหลายชนิด</b>: <i>I <b>work</b> (v) here. / My <b>work</b> (n) is hard.</i> ; <i>a <b>present</b> (n, PRE-sent)</i> vs <i>to <b>present</b> (v, pre-SENT)</i></li>
</ul>

<h4>🎨 ลำดับคุณศัพท์หลายตัว (B2)</h4>
<p><b>Opinion → Size → Age → Shape → Colour → Origin → Material → Purpose</b> + noun<br>
<i>a <b>beautiful small old round</b> table</i> · <i>a <b>lovely red Thai silk</b> scarf</i> · <i>a <b>new white sleeping</b> bag</i></p>`,
    quiz: [
      { q: "She explained the results very ______.", o: ["clear", "clearly", "clarity", "clarify"], a: 1, e: "ขยายกริยา explained → adverb" },
      { q: "The patient's condition improved ______ after the surgery.", o: ["significant", "significance", "significantly", "signify"], a: 2, e: "ขยายกริยา improved → adverb" },
      { q: "The ______ of the new vaccine surprised scientists.", o: ["effective", "effectively", "effectiveness", "effect on"], a: 2, e: "หลัง The ... of ต้องเป็นคำนาม → effectiveness" },
      { q: "This medicine tastes ______.", o: ["bitter", "bitterly", "bitterness", "embitter"], a: 0, e: "taste เป็น linking verb → ตามด้วย adjective" },
      { q: "Which word is an ADJECTIVE?", o: ["quickly", "friendly", "carefully", "slowly"], a: 1, e: "friendly ลงท้าย -ly แต่เป็นคุณศัพท์ (a friendly person)" },
      { q: "In \"He runs fast\", the word \"fast\" is a(n) ______.", o: ["noun", "verb", "adjective", "adverb"], a: 3, e: "ขยายกริยา runs → adverb (fast ใช้รูปเดียวกันทั้ง adj และ adv)" },
      { q: "\"I hardly slept last night\" means ______.", o: ["I slept very well.", "I almost didn't sleep.", "I slept for a long time.", "I worked hard all night."], a: 1, e: "hardly = แทบจะไม่ (ไม่ได้แปลว่า อย่างหนัก)" },
      { q: "Choose the correct order: a ______ table.", o: ["wooden beautiful round", "beautiful round wooden", "round wooden beautiful", "beautiful wooden round"], a: 1, e: "Opinion (beautiful) → Shape (round) → Material (wooden)" },
      { q: "Researchers want to ______ the risk of infection.", o: ["minimal", "minimise", "minimum", "minimally"], a: 1, e: "หลัง to ต้องเป็นกริยา → minimise (-ise = verb suffix)" },
      { q: "In \"Wow! That's amazing!\", \"Wow\" is a(n) ______.", o: ["interjection", "adverb", "conjunction", "pronoun"], a: 0, e: "คำอุทานแสดงอารมณ์ → interjection" }
    ]
  },
  {
    id: "tenses", title: "Tenses (12 Tenses)", th: "กาลทั้ง 12", level: "A2–B2",
    html: `
<p>Tense บอก <b>เวลา</b> (Present / Past / Future) และ <b>ลักษณะ</b> ของการกระทำ (Simple / Continuous / Perfect / Perfect Continuous) → 3 × 4 = 12 รูป</p>
<table class="tbl">
<tr><th></th><th>Simple</th><th>Continuous</th><th>Perfect</th><th>Perfect Continuous</th></tr>
<tr><th>Present</th><td>V1 (s/es)<br><i>She studies.</i></td><td>am/is/are + V-ing<br><i>She is studying.</i></td><td>have/has + V3<br><i>She has studied.</i></td><td>have/has been + V-ing<br><i>She has been studying.</i></td></tr>
<tr><th>Past</th><td>V2<br><i>She studied.</i></td><td>was/were + V-ing<br><i>She was studying.</i></td><td>had + V3<br><i>She had studied.</i></td><td>had been + V-ing<br><i>She had been studying.</i></td></tr>
<tr><th>Future</th><td>will + V1<br><i>She will study.</i></td><td>will be + V-ing<br><i>She will be studying.</i></td><td>will have + V3<br><i>She will have studied.</i></td><td>will have been + V-ing<br><i>She will have been studying.</i></td></tr>
</table>
<h4>จุดที่ออกสอบบ่อย</h4>
<ul>
<li><b>Present Perfect vs Past Simple:</b> ถ้ามีเวลาในอดีตที่ <u>ระบุชัด</u> (yesterday, in 2020, last week, ago) ใช้ Past Simple เท่านั้น — <i>I <b>saw</b> him yesterday.</i> (✗ I have seen him yesterday)</li>
<li>Present Perfect ใช้กับ <b>for / since / already / yet / ever / never / just / so far</b> — <i>I have lived here <b>since</b> 2019.</i></li>
<li><b>Past Continuous + Past Simple:</b> เหตุการณ์ยาวถูกขัดจังหวะ — <i>I <b>was reading</b> when the phone <b>rang</b>.</i></li>
<li><b>Past Perfect:</b> เหตุการณ์ที่เกิด <u>ก่อน</u> อีกเหตุการณ์ในอดีต — <i>When I arrived, the lecture <b>had</b> already <b>started</b>.</i></li>
<li><b>Stative verbs</b> (know, believe, like, want, belong, need, own, understand) ปกติไม่ใช้รูป continuous — <i>I <b>know</b> the answer.</i> (✗ I am knowing)</li>
<li>ประโยคเงื่อนไข/เวลาที่พูดถึงอนาคต (when, after, before, as soon as, until) ใช้ Present Simple ไม่ใช้ will — <i>I'll call you when I <b>get</b> home.</i></li>
</ul>`,
    quiz: [
      { q: "I ______ my homework yesterday evening.", o: ["have finished", "finished", "had been finishing", "finish"], a: 1, e: "มี yesterday (เวลาในอดีตที่ระบุชัด) → Past Simple" },
      { q: "She ______ in Chiang Mai since 2018.", o: ["lives", "lived", "has lived", "is living"], a: 2, e: "since + จุดเวลา → Present Perfect (ยังอยู่ถึงปัจจุบัน)" },
      { q: "While I ______ dinner, the lights went out.", o: ["cooked", "was cooking", "have cooked", "had cooked"], a: 1, e: "เหตุการณ์ยาวที่กำลังเกิดถูกขัดจังหวะ → Past Continuous" },
      { q: "By the time the ambulance arrived, the patient ______ consciousness.", o: ["has lost", "had lost", "loses", "was losing"], a: 1, e: "เกิดก่อนอีกเหตุการณ์ในอดีต → Past Perfect" },
      { q: "I'll text you as soon as I ______ the results.", o: ["will get", "get", "got", "am getting"], a: 1, e: "อนุประโยคเวลา (as soon as) พูดถึงอนาคต ใช้ Present Simple" },
      { q: "This time tomorrow, we ______ on the beach.", o: ["will lie", "will be lying", "will have lain", "lie"], a: 1, e: "กำลังทำอยู่ ณ เวลาหนึ่งในอนาคต → Future Continuous" },
      { q: "Which sentence is correct?", o: ["I am knowing the answer.", "I know the answer.", "I have been knowing the answer.", "I was knowing the answer yesterday."], a: 1, e: "know เป็น stative verb ไม่ใช้รูป continuous" },
      { q: "By next June, she ______ at the hospital for ten years.", o: ["will work", "works", "will have worked", "has worked"], a: 2, e: "By + เวลาในอนาคต (ครบเวลาแล้ว) → Future Perfect" }
    ]
  },
  {
    id: "sva", title: "Subject–Verb Agreement", th: "ความสอดคล้องประธาน–กริยา", level: "B1–B2",
    html: `
<p>กริยาต้องสอดคล้องกับ <b>ประธานตัวจริง</b> (ไม่ใช่คำที่อยู่ใกล้กริยาที่สุด)</p>
<ul>
<li>ประธาน + บุพบทวลี: <i>The <b>quality</b> of the photos <b>is</b> excellent.</i> (ประธานคือ quality)</li>
<li><b>Each / Every / Either / Neither / Everyone / Somebody</b> → กริยาเอกพจน์ — <i>Every student <b>has</b> a laptop.</i></li>
<li><b>Either A or B / Neither A nor B / Not only A but also B</b> → กริยาตาม B (ตัวที่ใกล้กว่า) — <i>Neither the teacher nor the students <b>were</b> ready.</i></li>
<li><b>A number of</b> + นามพหูพจน์ → กริยาพหูพจน์ / <b>The number of</b> → กริยาเอกพจน์ — <i>A number of students <b>are</b> absent. The number of students <b>is</b> increasing.</i></li>
<li>นามนับไม่ได้ (information, evidence, advice, equipment, research, news) → เอกพจน์ — <i>The news <b>is</b> good.</i></li>
<li>Gerund / to-infinitive เป็นประธาน → เอกพจน์ — <i>Reading novels <b>improves</b> vocabulary.</i></li>
<li>ประธานที่เชื่อมด้วย <b>along with / as well as / together with</b> → ดูที่ประธานตัวแรก — <i>The doctor, as well as the nurses, <b>was</b> tired.</i></li>
</ul>`,
    quiz: [
      { q: "The results of the experiment ______ surprising.", o: ["was", "were", "is", "has been"], a: 1, e: "ประธานคือ results (พหูพจน์)" },
      { q: "Every patient ______ a right to privacy.", o: ["have", "has", "are having", "were having"], a: 1, e: "Every + นามเอกพจน์ → กริยาเอกพจน์" },
      { q: "Neither the nurse nor the doctors ______ aware of the problem.", o: ["was", "were", "is", "has"], a: 1, e: "Neither...nor กริยาตามประธานที่ใกล้กว่า (doctors)" },
      { q: "The number of smokers ______ fallen in recent years.", o: ["have", "has", "are", "were"], a: 1, e: "The number of → เอกพจน์" },
      { q: "The information you gave me ______ very useful.", o: ["were", "are", "was", "have been"], a: 2, e: "information เป็นนามนับไม่ได้ → เอกพจน์" },
      { q: "Getting enough sleep ______ essential for teenagers.", o: ["are", "is", "were", "have been"], a: 1, e: "Gerund เป็นประธาน → เอกพจน์" },
      { q: "The professor, along with her students, ______ attending the conference.", o: ["are", "is", "were", "have been"], a: 1, e: "along with ไม่ทำให้ประธานเป็นพหูพจน์ ดูที่ professor" }
    ]
  },
  {
    id: "passive", title: "Active & Passive Voice", th: "ประโยคกรรมวาจก", level: "B1–B2",
    html: `
<p><b>Passive = be + V3</b> ใช้เมื่อสนใจ <u>สิ่งที่ถูกกระทำ</u> มากกว่าผู้กระทำ (พบมากในงานเขียนวิทยาศาสตร์)</p>
<table class="tbl">
<tr><th>Tense</th><th>Active</th><th>Passive</th></tr>
<tr><td>Present Simple</td><td>They test the samples.</td><td>The samples <b>are tested</b>.</td></tr>
<tr><td>Past Simple</td><td>They tested the samples.</td><td>The samples <b>were tested</b>.</td></tr>
<tr><td>Present Continuous</td><td>They are testing...</td><td>...<b>are being tested</b>.</td></tr>
<tr><td>Present Perfect</td><td>They have tested...</td><td>...<b>have been tested</b>.</td></tr>
<tr><td>Modal</td><td>They must test...</td><td>...<b>must be tested</b>.</td></tr>
<tr><td>Future</td><td>They will test...</td><td>...<b>will be tested</b>.</td></tr>
</table>
<ul>
<li>กริยาที่ไม่มีกรรม (intransitive) เช่น <i>happen, occur, arrive, die, appear</i> ทำเป็น passive ไม่ได้ — ✗ <i>The accident was happened.</i></li>
<li>Impersonal passive (ทางการ): <i>It <b>is believed</b> that... / He <b>is said to be</b> very talented.</i></li>
<li>Causative: <i>I <b>had</b> my blood pressure <b>checked</b>.</i> (ให้คนอื่นทำให้)</li>
</ul>`,
    quiz: [
      { q: "Penicillin ______ by Alexander Fleming in 1928.", o: ["discovered", "was discovered", "has discovered", "is discovered"], a: 1, e: "สิ่งที่ถูกค้นพบ + เวลาในอดีต → was + V3" },
      { q: "The new hospital ______ at the moment.", o: ["is building", "is being built", "has built", "builds"], a: 1, e: "กำลังถูกสร้าง → is being + V3" },
      { q: "All the samples must ______ at 4°C.", o: ["store", "be stored", "stored", "being stored"], a: 1, e: "modal + be + V3" },
      { q: "Which sentence is correct?", o: ["The accident was happened at night.", "The accident happened at night.", "The accident has happened at night yesterday.", "The accident was happen at night."], a: 1, e: "happen เป็นกริยาไม่มีกรรม ใช้ passive ไม่ได้" },
      { q: "It ______ that the virus spreads through the air.", o: ["believes", "is believed", "believed", "is believing"], a: 1, e: "Impersonal passive: It is believed that..." },
      { q: "I'm going to have my eyes ______ tomorrow.", o: ["test", "tested", "testing", "to test"], a: 1, e: "Causative: have + object + V3" }
    ]
  },
  {
    id: "conditionals", title: "Conditional Sentences", th: "ประโยคเงื่อนไข (If-clause)", level: "B1–B2",
    html: `
<table class="tbl">
<tr><th>Type</th><th>ใช้เมื่อ</th><th>โครงสร้าง</th><th>ตัวอย่าง</th></tr>
<tr><td>Zero</td><td>ความจริงทั่วไป/วิทยาศาสตร์</td><td>If + V1, V1</td><td>If you heat ice, it melts.</td></tr>
<tr><td>First</td><td>เป็นไปได้จริงในอนาคต</td><td>If + V1, will + V1</td><td>If it rains, I will stay home.</td></tr>
<tr><td>Second</td><td>สมมติ ไม่จริงในปัจจุบัน/อนาคต</td><td>If + V2 (were), would + V1</td><td>If I were you, I would apply.</td></tr>
<tr><td>Third</td><td>สมมติย้อนอดีต (ไม่ได้เกิดจริง)</td><td>If + had V3, would have V3</td><td>If I had studied, I would have passed.</td></tr>
<tr><td>Mixed</td><td>อดีต → ผลถึงปัจจุบัน</td><td>If + had V3, would + V1</td><td>If I had slept earlier, I wouldn't be tired now.</td></tr>
</table>
<ul>
<li><b>Unless</b> = if ... not — <i>Unless you hurry, you'll miss the bus.</i></li>
<li>Second conditional ใช้ <b>were</b> กับทุกประธานในภาษาทางการ — <i>If I were...</i></li>
<li>Inversion (ทางการ, C1): <i><b>Had I known</b>, I would have helped.</i> = If I had known... / <i><b>Should you</b> need help, call me.</i></li>
<li>ห้ามใส่ will ใน if-clause (ปกติ) — ✗ <i>If it will rain...</i></li>
</ul>`,
    quiz: [
      { q: "If you mix blue and yellow, you ______ green.", o: ["get", "will got", "would get", "got"], a: 0, e: "ความจริงทั่วไป → Zero conditional" },
      { q: "If I ______ you, I would talk to the teacher.", o: ["am", "was being", "were", "have been"], a: 2, e: "Second conditional: If I were you" },
      { q: "If she had left earlier, she ______ the train.", o: ["wouldn't miss", "won't miss", "wouldn't have missed", "didn't miss"], a: 2, e: "Third conditional → would have + V3" },
      { q: "______ you study harder, you won't pass the exam.", o: ["If", "Unless", "When", "Provided"], a: 1, e: "Unless = if not → ถ้าไม่ขยันจะสอบไม่ผ่าน" },
      { q: "If I had gone to bed earlier last night, I ______ so tired now.", o: ["wouldn't have been", "wouldn't be", "won't be", "am not"], a: 1, e: "Mixed: อดีต (last night) → ผลปัจจุบัน (now)" },
      { q: "______ I known about the test, I would have prepared.", o: ["If", "Had", "Have", "Were"], a: 1, e: "Inversion ของ Third conditional: Had I known = If I had known" },
      { q: "If it ______ tomorrow, we will cancel the trip.", o: ["will rain", "rains", "rained", "would rain"], a: 1, e: "First conditional: If + Present Simple" }
    ]
  },
  {
    id: "relative", title: "Relative Clauses", th: "อนุประโยคขยายนาม", level: "B1–B2",
    html: `
<table class="tbl">
<tr><th>คำ</th><th>ใช้กับ</th><th>ตัวอย่าง</th></tr>
<tr><td>who</td><td>คน (ประธาน/กรรม)</td><td>The doctor <b>who</b> treated me was kind.</td></tr>
<tr><td>whom</td><td>คน (กรรม, ทางการ / หลังบุพบท)</td><td>The man <b>to whom</b> I spoke...</td></tr>
<tr><td>which</td><td>สิ่งของ/สัตว์</td><td>The book <b>which</b> I borrowed...</td></tr>
<tr><td>that</td><td>คน/สิ่งของ (เฉพาะ defining)</td><td>The cell <b>that</b> divides...</td></tr>
<tr><td>whose</td><td>แสดงความเป็นเจ้าของ</td><td>The student <b>whose</b> phone was lost...</td></tr>
<tr><td>where / when</td><td>สถานที่ / เวลา</td><td>The hospital <b>where</b> I was born...</td></tr>
</table>
<ul>
<li><b>Defining</b> (จำเป็นต่อความหมาย, ไม่มี comma) vs <b>Non-defining</b> (ข้อมูลเสริม, มี comma)</li>
<li>Non-defining <b>ห้ามใช้ that</b> — <i>Bangkok, <b>which</b> is the capital, is crowded.</i> (✗ , that is the capital)</li>
<li>หลังบุพบทใช้ <b>whom/which</b> ไม่ใช้ that — <i>the topic <b>about which</b> we talked</i></li>
<li>ละ relative pronoun ได้เมื่อเป็น <u>กรรม</u> ใน defining clause — <i>The book (that) I read was great.</i></li>
<li><b>which</b> อ้างถึงทั้งประโยคได้ — <i>He passed the exam, <b>which</b> surprised everyone.</i></li>
</ul>`,
    quiz: [
      { q: "The nurse ______ looked after my grandmother was very patient.", o: ["which", "who", "whose", "where"], a: 1, e: "ขยายคน ทำหน้าที่ประธาน → who" },
      { q: "Siriraj Hospital, ______ was founded in 1888, is the oldest hospital in Thailand.", o: ["that", "which", "who", "where"], a: 1, e: "Non-defining (มี comma) ห้ามใช้ that → which (และเป็นประธานของ was founded จึงใช้ where ไม่ได้)" },
      { q: "That's the student ______ essay won the prize.", o: ["who", "whom", "whose", "which"], a: 2, e: "essay ของนักเรียน → whose" },
      { q: "This is the lab ______ we do our experiments.", o: ["which", "where", "when", "whose"], a: 1, e: "สถานที่ + ประโยคสมบูรณ์ (we do our experiments) → where" },
      { q: "The person to ______ you should send the form is Ms Smith.", o: ["who", "whom", "that", "which"], a: 1, e: "หลังบุพบท to ใช้ whom" },
      { q: "She didn't come to class, ______ made the teacher worried.", o: ["that", "which", "what", "who"], a: 1, e: "which อ้างถึงทั้งประโยคก่อนหน้า (non-defining)" }
    ]
  },
  {
    id: "reduced-relative", title: "Reduced Relative Clauses", th: "การลดรูปอนุประโยคขยายนาม", level: "B2–C1",
    html: `
<p>ลดรูป relative clause ได้ <b>เมื่อ who/which/that เป็นประธานของอนุประโยค</b> — ตัด relative pronoun (และ verb to be ถ้ามี) ออก แล้วเปลี่ยนรูปกริยา พบมากในบทความวิชาการและข้อสอบ Reading</p>
<table class="tbl">
<tr><th>แบบ</th><th>ประโยคเต็ม</th><th>ลดรูป</th></tr>
<tr><td><b>1. Active → V-ing</b></td><td>The students <u>who are waiting</u> outside...<br>People <u>who live</u> in cities...</td><td>The students <b>waiting</b> outside...<br>People <b>living</b> in cities...</td></tr>
<tr><td><b>2. Passive → V3</b></td><td>The drug <u>which was developed</u> in 1928...<br>Samples <u>that are stored</u> at 4°C...</td><td>The drug <b>developed</b> in 1928...<br>Samples <b>stored</b> at 4°C...</td></tr>
<tr><td><b>3. → to + V</b><br><small>หลัง the first / the last / the only / ขั้นสุด</small></td><td>She was the first woman <u>who won</u> the prize.</td><td>She was the first woman <b>to win</b> the prize.</td></tr>
<tr><td><b>4. ตัด who/which + be</b><br><small>หน้าคุณศัพท์วลี / บุพบทวลี / คำนาม</small></td><td>Students <u>who are interested in</u> medicine...<br>The book <u>that is on</u> the table...<br>Dr Lee, <u>who is</u> a surgeon, ...</td><td>Students <b>interested in</b> medicine...<br>The book <b>on</b> the table...<br>Dr Lee, <b>a surgeon</b>, ... <small>(appositive)</small></td></tr>
</table>
<h4>⚠️ ลดรูปไม่ได้ / ต้องระวัง</h4>
<ul>
<li>relative pronoun เป็น <b>กรรม</b> → ไม่ใช่การลดรูปแบบนี้ แต่ "ละ" pronoun ได้เฉยๆ โดยกริยาไม่เปลี่ยน: <i>The book (that) I read...</i> (✗ The book reading...)</li>
<li>มี <b>whose</b> หรือมีบุพบทนำหน้า (in which, to whom) → ลดรูปไม่ได้</li>
<li><b>V-ing ใช้ไม่ได้กับเหตุการณ์ที่เกิดครั้งเดียวจบในอดีต</b>: <i>The man <u>who stole</u> my bag was arrested.</i> → ✗ <i>The man stealing my bag was arrested.</i> (V-ing ฟังเหมือนกำลังขโมยอยู่) ให้คงประโยคเต็มไว้</li>
<li>เลือก V-ing หรือ V3 ให้ดูว่านามนั้น <b>ทำเอง</b> (V-ing) หรือ <b>ถูกทำ</b> (V3): <i>a man <b>holding</b> a box</i> vs <i>a box <b>held</b> by a man</i></li>
<li>Non-defining ลดรูปได้เหมือนกัน (คง comma ไว้): <i>The Chao Phraya, <b>flowing</b> through Bangkok, ...</i></li>
</ul>
<h4>🔎 เทคนิคทำข้อสอบ</h4>
<ul>
<li>ถ้าประโยคมี <b>กริยาแท้อยู่แล้ว</b> ช่องว่างหลังคำนามมักต้องเป็น V-ing / V3 (ไม่ใช่กริยาแท้ซ้ำ): <i>The patients ___ (treat) with the new drug <u>recovered</u> faster.</i> → <b>treated</b></li>
<li>อ่าน Reading: เจอ "นาม + V3" อย่าเพิ่งคิดว่าเป็น past tense ให้ลองเติม <i>which was/were</i> ในใจ</li>
</ul>`,
    quiz: [
      { q: "The woman ______ next to the window is my aunt.", o: ["sits", "sitting", "sat", "to sit"], a: 1, e: "= who is sitting (active) → V-ing" },
      { q: "Most of the products ______ in this factory are exported.", o: ["making", "made", "make", "are made"], a: 1, e: "= which are made (passive) → V3 ; ประโยคมีกริยาแท้ 'are exported' แล้ว จึงใส่ 'are made' ซ้ำไม่ได้" },
      { q: "Neil Armstrong was the first person ______ on the Moon.", o: ["walking", "walked", "to walk", "walks"], a: 2, e: "หลัง the first → to + V" },
      { q: "Patients ______ the new drug reported fewer side effects.", o: ["receiving", "received by", "are receiving", "receive"], a: 0, e: "= who received/were receiving (ผู้ป่วยเป็นผู้รับยา) → V-ing ; ประโยคมีกริยาแท้ reported แล้ว" },
      { q: "The data ______ in this study came from 20 hospitals.", o: ["using", "used", "uses", "to using"], a: 1, e: "ข้อมูลถูกใช้ (passive) → used" },
      { q: "Which sentence is a correct reduced relative clause?", o: ["The book reading by students is popular.", "The book read by many students is popular.", "The book whose cover reading is popular.", "The book I reading is popular."], a: 1, e: "หนังสือถูกอ่าน → read (V3) + by" },
      { q: "Which sentence should NOT be reduced with V-ing?", o: ["The people who live next door are friendly.", "The man who stole my bag was arrested yesterday.", "Students who want to join should register.", "The road that leads to the hospital is closed."], a: 1, e: "ขโมยครั้งเดียวจบในอดีต — ถ้าเปลี่ยนเป็น 'stealing' จะฟังเหมือนกำลังขโมยอยู่ ข้ออื่นเป็นสภาพ/นิสัย ลดรูปได้ (living, wanting, leading)" },
      { q: "Siriraj Hospital, ______ in 1888, is the oldest hospital in Thailand.", o: ["founding", "founded", "was founded", "to found"], a: 1, e: "= which was founded (non-defining, passive) → founded" }
    ]
  },
  {
    id: "reported", title: "Reported Speech", th: "ประโยคบอกเล่าทางอ้อม", level: "B1–B2",
    html: `
<p>เมื่อกริยานำเป็นอดีต (said, told, asked) มักถอย tense ไป 1 ขั้น (backshift)</p>
<table class="tbl">
<tr><th>Direct</th><th>Reported</th></tr>
<tr><td>am/is/are</td><td>was/were</td></tr>
<tr><td>V1 (Present Simple)</td><td>V2 (Past Simple)</td></tr>
<tr><td>V2 / have V3</td><td>had V3</td></tr>
<tr><td>will / can / may</td><td>would / could / might</td></tr>
<tr><td>today / tomorrow / yesterday</td><td>that day / the next day (the following day) / the day before (the previous day)</td></tr>
<tr><td>here / this / now</td><td>there / that / then</td></tr>
</table>
<ul>
<li><b>say</b> ไม่ต้องมีกรรม / <b>tell</b> ต้องมีกรรม — <i>She <b>said</b> (that)... / She <b>told me</b> (that)...</i></li>
<li>คำถาม → ใช้ลำดับประโยคบอกเล่า: <i>"Where do you live?" → He asked me where <b>I lived</b>.</i> (✗ where did I live)</li>
<li>Yes/No question → if/whether: <i>She asked <b>if</b> I was ready.</i></li>
<li>คำสั่ง → tell/ask + object + to V: <i>The doctor told me <b>to rest</b>.</i> / ปฏิเสธ: <i>told me <b>not to</b> eat...</i></li>
<li>ถ้าข้อความยังจริงอยู่ (ความจริงทั่วไป) ไม่ต้องถอย tense ก็ได้: <i>He said the Earth <b>goes</b> round the Sun.</i></li>
</ul>`,
    quiz: [
      { q: "\"I am tired,\" she said. → She said that she ______ tired.", o: ["is", "was", "has been", "be"], a: 1, e: "am → was" },
      { q: "\"Where do you study?\" he asked. → He asked me where ______.", o: ["did I study", "I studied", "do I study", "I study it"], a: 1, e: "Reported question ใช้ลำดับประโยคบอกเล่า + ถอย tense" },
      { q: "The doctor ______ me to drink more water.", o: ["said", "told", "spoke", "talked"], a: 1, e: "tell + กรรม + to V" },
      { q: "\"Don't touch the equipment,\" the teacher said. → The teacher told us ______ the equipment.", o: ["don't touch", "not touch", "not to touch", "to not touching"], a: 2, e: "คำสั่งปฏิเสธ → told + object + not to V" },
      { q: "\"Are you ready?\" she asked. → She asked ______ I was ready.", o: ["that", "if", "what", "do"], a: 1, e: "Yes/No question → if / whether" },
      { q: "\"I will call you tomorrow,\" he said. → He said he ______ call me the next day.", o: ["will", "would", "can", "shall"], a: 1, e: "will → would, tomorrow → the next day" }
    ]
  },
  {
    id: "gerund", title: "Gerunds & Infinitives", th: "V-ing และ to V", level: "B1–B2",
    html: `
<ul>
<li><b>+ V-ing:</b> enjoy, avoid, finish, mind, suggest, consider, keep, practise, deny, admit, risk, can't help, give up, look forward to, be used to</li>
<li><b>+ to V:</b> want, decide, hope, plan, agree, refuse, promise, manage, afford, seem, learn, expect, fail</li>
<li><b>หลังบุพบท → V-ing เสมอ:</b> <i>interested <b>in learning</b>, good <b>at swimming</b>, instead <b>of waiting</b></i></li>
<li><b>ความหมายเปลี่ยน:</b>
 <ul>
 <li><i>stop <b>to</b> V</i> = หยุดเพื่อไปทำ / <i>stop V-ing</i> = เลิกทำ</li>
 <li><i>remember/forget <b>to</b> V</i> = (จำ/ลืม) ที่ต้องทำ / <i>remember/forget V-ing</i> = (จำ/ลืม) ว่าเคยทำไปแล้ว</li>
 <li><i>try <b>to</b> V</i> = พยายาม / <i>try V-ing</i> = ลองทำดู</li>
 <li><i>regret <b>to</b> V</i> = เสียใจที่ต้อง (แจ้ง) / <i>regret V-ing</i> = เสียใจที่ได้ทำไปแล้ว</li>
 </ul></li>
<li><b>used to V</b> = เคยทำเป็นประจำในอดีต / <b>be used to V-ing</b> = เคยชินกับ</li>
</ul>`,
    quiz: [
      { q: "She avoided ______ the question.", o: ["to answer", "answering", "answer", "answered"], a: 1, e: "avoid + V-ing" },
      { q: "We decided ______ a taxi.", o: ["taking", "to take", "take", "took"], a: 1, e: "decide + to V" },
      { q: "I'm looking forward to ______ you.", o: ["meet", "meeting", "met", "be meeting"], a: 1, e: "to เป็นบุพบท → V-ing" },
      { q: "He stopped ______ because his doctor told him it was dangerous. (เขาเลิกสูบ)", o: ["to smoke", "smoking", "smoke", "smoked"], a: 1, e: "stop V-ing = เลิกทำ" },
      { q: "Please remember ______ the door when you leave.", o: ["locking", "to lock", "lock", "locked"], a: 1, e: "remember to V = จำที่จะต้องทำ (ยังไม่ได้ทำ)" },
      { q: "I'm not used to ______ up so early.", o: ["get", "getting", "got", "have got"], a: 1, e: "be used to + V-ing = เคยชิน" },
      { q: "She is interested ______ biology.", o: ["to study", "in studying", "for studying", "study"], a: 1, e: "interested in + V-ing" }
    ]
  },
  {
    id: "modals", title: "Modal Verbs", th: "กริยาช่วย (รวม deduction)", level: "B1–C1",
    html: `
<table class="tbl">
<tr><th>หน้าที่</th><th>Modal</th><th>ตัวอย่าง</th></tr>
<tr><td>ความจำเป็น (กฎ/ภายนอก)</td><td>must / have to</td><td>You <b>must</b> wear a mask in the lab.</td></tr>
<tr><td>ไม่จำเป็น</td><td>don't have to / needn't</td><td>You <b>don't have to</b> come. (ไม่มาก็ได้)</td></tr>
<tr><td>ห้าม</td><td>mustn't</td><td>You <b>mustn't</b> eat in the lab. (ห้าม!)</td></tr>
<tr><td>คำแนะนำ</td><td>should / ought to</td><td>You <b>should</b> see a doctor.</td></tr>
<tr><td>ความเป็นไปได้</td><td>may / might / could</td><td>It <b>might</b> rain later.</td></tr>
</table>
<h4>Deduction (การคาดเดาอย่างมีเหตุผล)</h4>
<table class="tbl">
<tr><th>ความมั่นใจ</th><th>ปัจจุบัน</th><th>อดีต</th></tr>
<tr><td>แน่ใจว่าใช่ (~95%)</td><td>must + V1</td><td>must have + V3</td></tr>
<tr><td>อาจจะ</td><td>may / might / could + V1</td><td>may / might / could have + V3</td></tr>
<tr><td>แน่ใจว่าไม่ใช่</td><td>can't + V1</td><td>can't / couldn't have + V3</td></tr>
</table>
<ul>
<li><b>should have + V3</b> = น่าจะทำ (แต่ไม่ได้ทำ) — <i>You <b>should have told</b> me.</i></li>
<li><b>needn't have + V3</b> = ทำไปแล้วโดยไม่จำเป็น</li>
<li>หลัง modal ใช้ V1 เสมอ (✗ <i>can swims</i>, ✗ <i>must to go</i>)</li>
</ul>`,
    quiz: [
      { q: "You ______ smoke in the hospital. It's against the rules.", o: ["don't have to", "mustn't", "needn't", "might not"], a: 1, e: "ห้ามทำ (กฎ) → mustn't" },
      { q: "Tomorrow is a holiday, so we ______ wake up early.", o: ["mustn't", "don't have to", "can't", "shouldn't have"], a: 1, e: "ไม่จำเป็น → don't have to" },
      { q: "She's been studying all night. She ______ be exhausted.", o: ["can't", "must", "needn't", "mustn't"], a: 1, e: "มั่นใจว่าใช่ → must" },
      { q: "He ______ have seen me — I wasn't there.", o: ["must", "can't", "should", "might"], a: 1, e: "มั่นใจว่าเป็นไปไม่ได้ในอดีต → can't have" },
      { q: "I failed the test. I ______ harder.", o: ["should study", "should have studied", "must have studied", "can't have studied"], a: 1, e: "น่าจะทำแต่ไม่ได้ทำ → should have + V3" },
      { q: "The lights are off. They ______ have gone out.", o: ["might", "can't", "needn't", "shouldn't"], a: 0, e: "อาจจะ (คาดเดาอดีต) → might have + V3" }
    ]
  },
  {
    id: "articles", title: "Articles (a / an / the / Ø)", th: "คำนำหน้านาม", level: "A2–B2",
    html: `
<ul>
<li><b>a / an</b> + นามนับได้เอกพจน์ที่ <u>ยังไม่เจาะจง</u> / กล่าวถึงครั้งแรก — ใช้ <b>an</b> ตาม <u>เสียง</u> สระ: <i>an hour, an MRI scan, a university, a European country</i></li>
<li><b>the</b> = เจาะจง / กล่าวถึงแล้ว / มีหนึ่งเดียว: <i>the sun, the internet, the heart</i> (อวัยวะในความหมายทั่วไป)</li>
<li><b>the</b> + ขั้นสุด/ลำดับที่: <i>the best, the first</i></li>
<li><b>the</b> + แม่น้ำ ทะเล มหาสมุทร เทือกเขา ประเทศที่เป็นพหูพจน์/มีคำว่า Republic/Kingdom: <i>the Chao Phraya, the Pacific, the Alps, the Philippines, the UK</i></li>
<li><b>ไม่ใส่ article (Ø):</b> นามพหูพจน์/นับไม่ได้ในความหมายทั่วไป — <i><b>Doctors</b> save lives. <b>Water</b> boils at 100°C.</i> ; ชื่อประเทศ/เมืองส่วนใหญ่ <i>Thailand, Bangkok</i> ; มื้ออาหาร <i>have breakfast</i> ; <i>go to school / hospital / bed</i> (ไปตามหน้าที่ของสถานที่ — แบบ British)</li>
</ul>`,
    quiz: [
      { q: "She waited for ______ hour.", o: ["a", "an", "the", "Ø (ไม่ใส่)"], a: 1, e: "hour ขึ้นต้นด้วยเสียงสระ /aʊ/ → an" },
      { q: "He studies at ______ university in Bangkok.", o: ["a", "an", "the", "Ø (ไม่ใส่)"], a: 0, e: "university ขึ้นต้นด้วยเสียง /j/ (พยัญชนะ) → a" },
      { q: "______ Mekong is one of the longest rivers in Asia.", o: ["A", "An", "The", "Ø (ไม่ใส่)"], a: 2, e: "ชื่อแม่น้ำใช้ the" },
      { q: "______ honesty is important in medicine.", o: ["A", "An", "The", "Ø (ไม่ใส่)"], a: 3, e: "นามนามธรรมนับไม่ได้ในความหมายทั่วไป → ไม่ใส่ article" },
      { q: "This is ______ most interesting book I have ever read.", o: ["a", "an", "the", "Ø (ไม่ใส่)"], a: 2, e: "ขั้นสุด → the most" },
      { q: "I saw a dog and a cat. ______ dog was chasing the cat.", o: ["A", "An", "The", "Ø (ไม่ใส่)"], a: 2, e: "กล่าวถึงแล้ว → the" }
    ]
  },
  {
    id: "comparison", title: "Comparison", th: "การเปรียบเทียบ", level: "A2–B2",
    html: `
<ul>
<li>คำ 1 พยางค์: <i>tall → taller → the tallest</i> ; ลงท้าย y: <i>easy → easier → the easiest</i></li>
<li>คำ 2+ พยางค์: <i>more/most important</i></li>
<li>ผิดปกติ: <i>good–better–best, bad–worse–worst, far–further/farther–furthest, little–less–least, many/much–more–most</i></li>
<li><b>as + adj + as</b> = เท่ากัน ; <b>not as/so ... as</b> = ไม่เท่า</li>
<li><b>The + comparative ..., the + comparative</b> = ยิ่ง...ยิ่ง — <i><b>The more</b> you practise, <b>the better</b> you get.</i></li>
<li>ขยายขั้นกว่า: <i><b>much / far / a lot / slightly / a bit</b> + bigger</i> (✗ very bigger)</li>
<li><b>fewer</b> + นามนับได้ / <b>less</b> + นามนับไม่ได้ — <i>fewer students, less time</i></li>
</ul>`,
    quiz: [
      { q: "This exam was ______ than the last one.", o: ["more difficult", "difficulter", "most difficult", "more difficulter"], a: 0, e: "difficult 3 พยางค์ → more difficult" },
      { q: "The ______ you sleep, the worse you feel.", o: ["little", "less", "least", "fewer"], a: 1, e: "The + comparative, the + comparative" },
      { q: "There are ______ students in the class this year.", o: ["less", "fewer", "least", "little"], a: 1, e: "students นับได้ → fewer" },
      { q: "My score is ______ better than yours.", o: ["very", "much", "more", "most"], a: 1, e: "ขยายขั้นกว่าด้วย much (ไม่ใช้ very)" },
      { q: "She is not ______ tall as her brother.", o: ["so", "more", "than", "most"], a: 0, e: "not so/as ... as" },
      { q: "This is the ______ result we've ever had.", o: ["worse", "worst", "baddest", "most bad"], a: 1, e: "bad → worse → the worst" }
    ]
  },
  {
    id: "inversion", title: "Inversion & Emphasis (B2–C1)", th: "การสลับที่เพื่อเน้น (ระดับสูง)", level: "B2–C1",
    html: `
<p>เมื่อขึ้นต้นประโยคด้วยคำ/วลีเชิงปฏิเสธหรือจำกัด จะสลับเอา <b>กริยาช่วย</b> มาไว้หน้าประธาน (เหมือนประโยคคำถาม) — ภาษาทางการ ใช้ใน Writing ระดับ B2–C1</p>
<ul>
<li><b>Never (before)</b>: <i>Never <b>have I seen</b> such a beautiful view.</i></li>
<li><b>Rarely / Seldom</b>: <i>Rarely <b>do students</b> score full marks.</i></li>
<li><b>Not only ... but (also)</b>: <i>Not only <b>is she</b> clever, but she is also kind.</i></li>
<li><b>No sooner ... than</b>: <i>No sooner <b>had I arrived</b> than it started to rain.</i></li>
<li><b>Hardly / Scarcely ... when</b>: <i>Hardly <b>had we started</b> when the fire alarm rang.</i></li>
<li><b>Only after / Only when / Only then</b>: <i>Only after the test <b>did I realise</b> my mistake.</i></li>
<li><b>Under no circumstances</b>: <i>Under no circumstances <b>should you</b> share your password.</i></li>
<li><b>Cleft sentence</b> (เน้น): <i><b>It was</b> the nurse <b>who</b> noticed the problem. / <b>What</b> I need <b>is</b> more time.</i></li>
</ul>`,
    quiz: [
      { q: "Never ______ such a difficult exam.", o: ["I have taken", "have I taken", "I took", "did I taken"], a: 1, e: "Never ขึ้นต้น → สลับ have I" },
      { q: "Not only ______ late, but he also forgot his homework.", o: ["he was", "was he", "he is", "did he"], a: 1, e: "Not only ขึ้นต้น → was he" },
      { q: "No sooner had she left ______ the phone rang.", o: ["when", "than", "then", "that"], a: 1, e: "No sooner ... than (คู่กัน)" },
      { q: "Only after the results came out ______ how much I had improved.", o: ["I realised", "did I realise", "I did realise", "realised I"], a: 1, e: "Only after + clause → สลับที่ในประโยคหลัก: did I realise" },
      { q: "Under no circumstances ______ leave the lab door open.", o: ["you should", "should you", "you must", "do you should"], a: 1, e: "Under no circumstances → should you" },
      { q: "Hardly had we sat down ______ the lecture began.", o: ["than", "when", "then", "so"], a: 1, e: "Hardly ... when (คู่กัน)" }
    ]
  },
  {
    id: "connectors", title: "Conjunctions vs Sentence Connectors", th: "คำสันธาน vs คำเชื่อมประโยค (ใช้กับ Transitions)", level: "B1–B2",
    html: `
<p>ข้อผิดพลาดที่พบบ่อยที่สุดในการเขียน: ใช้ <b>However</b> แบบ <b>but</b> หรือใช้ <b>Although</b> แบบ <b>However</b></p>
<table class="tbl">
<tr><th>ชนิด</th><th>คำ</th><th>เครื่องหมาย/ตำแหน่ง</th></tr>
<tr><td>Coordinating conjunction</td><td>and, but, or, so, yet</td><td>เชื่อมในประโยคเดียว: <i>It was late, <b>but</b> we continued.</i></td></tr>
<tr><td>Subordinating conjunction</td><td>although, though, even though, because, since, while, whereas, unless, if</td><td>นำอนุประโยค: <i><b>Although</b> it was late, we continued.</i></td></tr>
<tr><td>Sentence connector (transition)</td><td>however, therefore, moreover, nevertheless...</td><td>ขึ้นต้นประโยคใหม่ + comma หรือหลัง semicolon: <i>It was late. <b>However,</b> we continued.</i> / <i>It was late; <b>however,</b> we continued.</i></td></tr>
<tr><td>Preposition</td><td>despite, in spite of, because of, due to</td><td>ตามด้วยคำนาม/V-ing: <i><b>Despite</b> the rain, we went out.</i></td></tr>
</table>
<ul>
<li>✗ <i>It was late, however we continued.</i> (comma splice) → ✓ <i>It was late; however, we continued.</i></li>
<li>✗ <i>Despite it was raining...</i> → ✓ <i>Despite the rain... / Although it was raining...</i></li>
<li>✗ <i>Although it was late, but we continued.</i> → ใช้ although หรือ but อย่างใดอย่างหนึ่ง</li>
</ul>`,
    quiz: [
      { q: "______ the heavy traffic, we arrived on time.", o: ["Although", "Despite", "However", "Because"], a: 1, e: "ตามด้วยคำนาม (the heavy traffic) → Despite" },
      { q: "______ it was raining, the match continued.", o: ["Despite", "In spite of", "Although", "However"], a: 2, e: "ตามด้วยอนุประโยค (it was raining) → Although" },
      { q: "Which sentence is punctuated correctly?", o: ["The drug works, however it is expensive.", "The drug works; however, it is expensive.", "The drug works however, it is expensive.", "The drug works, however, it is expensive."], a: 1, e: "However เป็น sentence connector: ใช้ ; however, หรือขึ้นประโยคใหม่" },
      { q: "Which sentence is correct?", o: ["Although she was ill, but she went to school.", "Although she was ill, she went to school.", "Despite she was ill, she went to school.", "She was ill, although, she went to school."], a: 1, e: "Although + clause, main clause (ไม่ใส่ but ซ้ำ)" },
      { q: "The flight was cancelled ______ bad weather.", o: ["because", "because of", "although", "therefore"], a: 1, e: "ตามด้วยคำนาม → because of" },
      { q: "Some people love winter, ______ others prefer summer.", o: ["whereas", "despite", "therefore", "moreover"], a: 0, e: "whereas เชื่อมสองอนุประโยคที่เปรียบต่างกัน" }
    ]
  }
];
