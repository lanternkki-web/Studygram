/* Grammar — in-depth subtopics (part 3: Gerunds & Infinitives, Modals, Articles, Comparison).
   Quiz format: [question, [CORRECT first, ...wrong], explanation] */
window.GRAMMAR_SUBS = Object.assign(window.GRAMMAR_SUBS || {}, {

  gerund: [
    { id: "verb-ing", title: "กริยาที่ตามด้วย V-ing", html: `
<p>จำเป็นกลุ่ม: <b>avoid, admit, appreciate, consider, delay, deny, dislike, enjoy, finish, imagine, involve, keep, mind, miss, postpone, practise, quit, recommend, risk, suggest, tolerate</b></p>
<p>วลี: <b>can't help, can't stand, it's no use, it's worth, there's no point (in), feel like, look forward to, be used to, get used to, object to, give up, carry on, put off</b></p>
<ul><li><i>She <b>avoided answering</b> the question.</i></li>
<li><i>Would you <b>mind closing</b> the window?</i></li>
<li><i>This book <b>is worth reading</b>.</i></li>
<li><i>I <b>can't help laughing</b>.</i> (อดไม่ได้)</li>
<li><i>I <b>don't feel like going</b> out.</i></li></ul>
<h4>Gerund เป็นประธาน/กรรม</h4>
<p><i><b>Smoking</b> is harmful.</i> · <i>I love <b>reading</b>.</i> · ปฏิเสธ: <b>not + V-ing</b> — <i>I regret <b>not studying</b>.</i></p>
<p class="note">💡 Gerund + possessive (ทางการ): <i>Do you mind <b>my opening</b> the window?</i></p>`,
      quiz: [
        ["I really enjoy ______ to podcasts.", ["listening", "to listen", "listen", "listened"], "enjoy + V-ing"],
        ["Would you mind ______ the door?", ["closing", "to close", "close", "closed"], "mind + V-ing"],
        ["He finally finished ______ his thesis.", ["writing", "to write", "write", "written"], "finish + V-ing"],
        ["It's no use ______ about it now.", ["complaining", "to complain", "complain", "complained"], "It's no use + V-ing"],
        ["She is considering ______ abroad.", ["studying", "to study", "study", "studied"], "consider + V-ing"],
        ["I regret ______ harder at school. (เสียใจที่ไม่ได้ขยัน)", ["not studying", "studying not", "to not study", "don't study"], "ปฏิเสธ gerund → not + V-ing"]
      ] },
    { id: "verb-to", title: "กริยาที่ตามด้วย to V / object + to V", html: `
<h4>verb + to V</h4>
<p><b>afford, agree, aim, appear, arrange, attempt, choose, decide, deserve, expect, fail, hope, intend, learn, manage, offer, plan, prepare, pretend, promise, refuse, seem, tend, threaten, wait, want, would like</b></p>
<p><i>We <b>can't afford to buy</b> it.</i> · <i>She <b>managed to finish</b>.</i> · <i>He <b>tends to forget</b> names.</i></p>
<h4>verb + object + to V</h4>
<p><b>advise, allow, ask, cause, encourage, enable, expect, force, invite, permit, persuade, remind, require, teach, tell, want, warn</b></p>
<p><i>The teacher <b>encouraged us to ask</b> questions.</i> · <i>This drug <b>enables patients to sleep</b>.</i></p>
<h4>verb + object + V1 (ไม่มี to)</h4>
<p><b>make, let, help (to ได้ทั้งมี/ไม่มี), have (causative)</b> — <i>My mum <b>made me clean</b> my room. · <b>Let me help</b> you.</i></p>
<p class="note">💡 ⚠️ <b>allow / permit / advise / recommend</b>: ถ้าไม่มี object ใช้ V-ing — <i>They don't <b>allow smoking</b>.</i> แต่มี object ใช้ to V — <i>They don't <b>allow people to smoke</b>.</i></p>`,
      quiz: [
        ["We decided ______ the train.", ["to take", "taking", "take", "took"], "decide + to V"],
        ["She refused ______ the question.", ["to answer", "answering", "answer", "answered"], "refuse + to V"],
        ["My parents encouraged me ______ medicine.", ["to study", "studying", "study", "studied"], "encourage + O + to V"],
        ["The teacher made us ______ the essay again.", ["rewrite", "to rewrite", "rewriting", "rewritten"], "make + O + V1"],
        ["The hospital doesn't allow ______ in the building.", ["smoking", "to smoke", "smoke", "people smoking"], "allow ไม่มี object → V-ing"],
        ["I can't afford ______ a new phone.", ["to buy", "buying", "buy", "bought"], "afford + to V"]
      ] },
    { id: "meaning-change", title: "ตามด้วยได้ทั้งคู่ แต่ความหมายเปลี่ยน", html: `
<table class="tbl"><tr><th>กริยา</th><th>+ to V</th><th>+ V-ing</th></tr>
<tr><td><b>remember</b></td><td>จำได้ว่าต้องทำ (ยังไม่ทำ): <i>Remember <b>to lock</b> the door.</i></td><td>จำได้ว่าเคยทำแล้ว: <i>I remember <b>locking</b> it.</i></td></tr>
<tr><td><b>forget</b></td><td>ลืมทำ: <i>I forgot <b>to call</b> her.</i></td><td>ลืมว่าเคยทำ: <i>I'll never forget <b>meeting</b> him.</i></td></tr>
<tr><td><b>stop</b></td><td>หยุด (สิ่งอื่น) เพื่อไปทำ: <i>He stopped <b>to drink</b> water.</i></td><td>เลิก/หยุดทำสิ่งนั้น: <i>He stopped <b>smoking</b>.</i></td></tr>
<tr><td><b>try</b></td><td>พยายาม (ยาก): <i>I tried <b>to open</b> the jar.</i></td><td>ลองทำดู (ทดลอง): <i>Try <b>adding</b> some salt.</i></td></tr>
<tr><td><b>regret</b></td><td>เสียใจที่ต้อง (แจ้ง): <i>We regret <b>to inform</b> you...</i></td><td>เสียใจที่ทำไปแล้ว: <i>I regret <b>saying</b> that.</i></td></tr>
<tr><td><b>mean</b></td><td>ตั้งใจ: <i>I didn't mean <b>to hurt</b> you.</i></td><td>หมายความว่า/ทำให้ต้อง: <i>This job means <b>working</b> nights.</i></td></tr>
<tr><td><b>go on</b></td><td>ทำสิ่งใหม่ต่อจากเดิม: <i>She went on <b>to become</b> a doctor.</i></td><td>ทำสิ่งเดิมต่อไป: <i>He went on <b>talking</b>.</i></td></tr>
<tr><td><b>need</b></td><td>ต้อง (active): <i>I need <b>to wash</b> my car.</i></td><td>ต้องถูกทำ (passive): <i>My car needs <b>washing</b>.</i></td></tr></table>
<p class="muted">like, love, hate, prefer, begin, start, continue ใช้ได้ทั้งสองแบบโดยความหมายแทบไม่ต่าง (แต่ would like/would love + to V เสมอ)</p>`,
      quiz: [
        ["Don't forget ______ your medicine tonight.", ["to take", "taking", "take", "took"], "ลืมที่จะต้องทำ → to V"],
        ["I remember ______ this film when I was a child.", ["watching", "to watch", "watch", "watched"], "จำได้ว่าเคยทำ → V-ing"],
        ["On the way home, we stopped ______ some fruit.", ["to buy", "buying", "buy", "bought"], "หยุดเพื่อไปซื้อ → to V"],
        ["If you can't sleep, try ______ a warm drink before bed.", ["having", "to have", "have", "had"], "ลองทำดู → V-ing"],
        ["The garden needs ______.", ["watering", "to water", "water", "watered"], "need + V-ing = ต้องถูกทำ"],
        ["After graduating from Siriraj, she went on ______ a famous surgeon.", ["to become", "becoming", "become", "became"], "ทำสิ่งใหม่ต่อ → to V"]
      ] },
    { id: "prep-ing", title: "หลังบุพบท + 'to' ที่เป็นบุพบท", html: `
<p><b>หลังบุพบทใช้ V-ing เสมอ</b> (in, on, at, of, for, about, without, before, after, by, instead of, despite...)</p>
<ul><li><i>She is good <b>at solving</b> problems.</i></li>
<li><i>He left <b>without saying</b> goodbye.</i></li>
<li><i><b>Before taking</b> this medicine, read the label.</i></li>
<li><i>You can improve <b>by practising</b> every day.</i></li></ul>
<h4>'to' ที่เป็นบุพบท (ต้องตามด้วย V-ing!)</h4>
<p>ทดสอบ: ถ้าแทนด้วยคำนามได้ → to เป็นบุพบท</p>
<p><b>look forward to, be used to, get used to, object to, be committed to, be devoted to, when it comes to, in addition to, contribute to, be opposed to, prefer A to B</b></p>
<p><i>I look forward <b>to hearing</b> from you.</i> (✗ to hear) · <i>I prefer walking <b>to driving</b>.</i></p>`,
      quiz: [
        ["She is interested ______ a nurse.", ["in becoming", "to become", "in become", "for becoming"], "บุพบท in + V-ing"],
        ["I'm looking forward to ______ you.", ["seeing", "see", "saw", "have seen"], "to เป็นบุพบท → V-ing"],
        ["He left the room without ______ a word.", ["saying", "to say", "say", "said"], "without + V-ing"],
        ["When it comes to ______ essays, she's the best in class.", ["writing", "write", "wrote", "be written"], "when it comes to + V-ing"],
        ["You can save energy by ______ off the lights.", ["turning", "turn", "to turn", "turned"], "by + V-ing"],
        ["She is committed to ______ the lives of poor families.", ["improving", "improve", "improved", "be improve"], "be committed to + V-ing"]
      ] },
    { id: "used-to", title: "used to / be used to / get used to", html: `
<table class="tbl"><tr><th>โครงสร้าง</th><th>ความหมาย</th><th>ตัวอย่าง</th></tr>
<tr><td><b>used to + V1</b></td><td>เคยทำเป็นประจำในอดีต (ตอนนี้ไม่ทำแล้ว)</td><td><i>I <b>used to play</b> the piano.</i></td></tr>
<tr><td><b>be used to + V-ing / noun</b></td><td>เคยชินกับ (ตอนนี้)</td><td><i>I'<b>m used to getting</b> up early.</i></td></tr>
<tr><td><b>get used to + V-ing / noun</b></td><td>ค่อยๆ เริ่มชิน</td><td><i>You'll <b>get used to wearing</b> glasses.</i></td></tr></table>
<p>ปฏิเสธ/คำถาม used to: <i>I <b>didn't use to</b> like vegetables.</i> · <i><b>Did</b> you <b>use to</b> live here?</i> (ไม่มี d)</p>
<p><b>would</b> ใช้แทน used to ได้เฉพาะ <u>การกระทำ</u> ซ้ำๆ (ไม่ใช่สภาพ): <i>Every summer we <b>would</b> visit Grandma.</i> · ✗ <i>I would have long hair.</i> → ✓ <i>I used to have long hair.</i></p>
<p class="note">💡 อย่าสับสนกับ <b>be used to + V1</b> (passive ของ use = ถูกใช้เพื่อ): <i>This machine <b>is used to measure</b> blood pressure.</i></p>`,
      quiz: [
        ["I ______ in Hat Yai when I was a child.", ["used to live", "am used to living", "used to living", "use to live"], "เคยทำในอดีต → used to + V1"],
        ["She's lived in London for years, so she ______ the cold weather.", ["is used to", "used to", "uses to", "is used"], "เคยชิน → be used to + noun"],
        ["It took me months to get used to ______ on the left.", ["driving", "drive", "drove", "be driving"], "get used to + V-ing"],
        ["Did you ______ wear glasses?", ["use to", "used to", "using to", "be used to"], "Did + use to (ไม่มี d)"],
        ["This device ______ measure heart rate.", ["is used to", "used to", "is used to measuring", "uses to"], "ถูกใช้เพื่อ → be used to + V1 (passive)"],
        ["When I was little, I ______ have very long hair.", ["used to", "would", "was used to", "am used to"], "สภาพในอดีต → used to (ไม่ใช้ would)"]
      ] }
  ],

  modals: [
    { id: "ability", title: "Ability: can / could / be able to", html: `
<table class="tbl"><tr><th>เวลา</th><th>รูป</th><th>ตัวอย่าง</th></tr>
<tr><td>ปัจจุบัน</td><td>can / am able to</td><td><i>She <b>can</b> speak three languages.</i></td></tr>
<tr><td>อดีต (ความสามารถทั่วไป)</td><td>could / was able to</td><td><i>I <b>could</b> swim when I was five.</i></td></tr>
<tr><td>อดีต (ทำสำเร็จในครั้งนั้น)</td><td><b>was able to / managed to</b> (ไม่ใช้ could ในประโยคบอกเล่า)</td><td><i>The fire spread fast, but everyone <b>was able to</b> escape.</i></td></tr>
<tr><td>อนาคต / หลัง modal / perfect</td><td><b>will be able to / have been able to</b></td><td><i>You <b>will be able to</b> walk soon.</i> (✗ will can)</td></tr></table>
<p>ปฏิเสธ couldn't ใช้ได้ทั้งความสามารถทั่วไปและครั้งเดียว: <i>I <b>couldn't</b> open the door.</i></p>
<p><b>could have + V3</b> = สามารถทำได้แต่ไม่ได้ทำ: <i>You <b>could have</b> asked me for help!</i></p>`,
      quiz: [
        ["After the surgery, he will ______ walk again.", ["be able to", "can", "could", "able"], "อนาคต → will be able to"],
        ["The exam was hard, but I ______ answer all the questions.", ["was able to", "could", "can", "am able"], "ทำสำเร็จครั้งเดียวในอดีต → was able to"],
        ["When she was young, she ______ run very fast.", ["could", "can", "is able to", "will be able"], "ความสามารถทั่วไปในอดีต"],
        ["I haven't ______ sleep well recently.", ["been able to", "could", "can", "able"], "perfect → been able to"],
        ["Why didn't you tell me? I ______ helped you.", ["could have", "can have", "could", "was able"], "ทำได้แต่ไม่ได้ทำ → could have V3"],
        ["Which is correct?", ["I'd like to be able to play the guitar.", "I'd like to can play the guitar.", "I'd like can play the guitar.", "I'd like to could play the guitar."], "หลัง to ใช้ be able to"]
      ] },
    { id: "obligation", title: "Obligation: must / have to / mustn't / don't have to / needn't", html: `
<table class="tbl"><tr><th>รูป</th><th>ความหมาย</th><th>ตัวอย่าง</th></tr>
<tr><td><b>must</b></td><td>ต้อง (ผู้พูดเห็นว่าจำเป็น/กฎเขียน)</td><td><i>I <b>must</b> study harder.</i> · <i>Passengers <b>must</b> wear seat belts.</i></td></tr>
<tr><td><b>have to</b></td><td>ต้อง (ภาระจากภายนอก กฎ/สถานการณ์)</td><td><i>I <b>have to</b> wear a uniform at school.</i></td></tr>
<tr><td><b>mustn't</b></td><td><b>ห้าม</b></td><td><i>You <b>mustn't</b> use your phone during the exam.</i></td></tr>
<tr><td><b>don't have to / needn't</b></td><td><b>ไม่จำเป็นต้อง</b> (ทำก็ได้)</td><td><i>You <b>don't have to</b> come if you're busy.</i></td></tr>
<tr><td><b>should / ought to</b></td><td>ควร (แนะนำ)</td><td><i>You <b>should</b> drink more water.</i></td></tr></table>
<h4>เวลาอื่น — must ไม่มีรูปอดีต/อนาคต</h4>
<p>อดีต: <b>had to</b> — <i>I <b>had to</b> wait for an hour.</i> · อนาคต: <b>will have to</b></p>
<h4>needn't have V3 vs didn't need to</h4>
<p><i>I <b>needn't have bought</b> milk.</i> = ซื้อมาแล้ว แต่ไม่จำเป็น (เสียเปล่า)<br><i>I <b>didn't need to</b> buy milk.</i> = ไม่จำเป็นต้องซื้อ (มักไม่ได้ซื้อ)</p>`,
      quiz: [
        ["You ______ park here. It's a hospital entrance.", ["mustn't", "don't have to", "needn't", "didn't have to"], "ห้าม → mustn't"],
        ["Tomorrow is Saturday, so I ______ get up early.", ["don't have to", "mustn't", "can't", "haven't to"], "ไม่จำเป็น → don't have to"],
        ["Yesterday I ______ stay late at school to finish my project.", ["had to", "must", "must have", "have to"], "อดีตของ must → had to"],
        ["I ______ taken an umbrella — it didn't rain at all.", ["needn't have", "mustn't have", "didn't need", "shouldn't"], "ทำไปแล้วโดยไม่จำเป็น"],
        ["In Thailand, drivers ______ drive on the left.", ["have to", "don't have to", "needn't", "mustn't"], "กฎภายนอก → have to"],
        ["You ______ bring food — lunch is provided.", ["needn't", "mustn't", "must", "have to"], "ไม่จำเป็น → needn't"]
      ] },
    { id: "advice", title: "Advice & Criticism: should / ought to / had better / should have", html: `
<table class="tbl"><tr><th>รูป</th><th>ใช้</th><th>ตัวอย่าง</th></tr>
<tr><td><b>should / ought to + V1</b></td><td>คำแนะนำทั่วไป</td><td><i>You <b>should</b> see a doctor.</i> · <i>You <b>ought to</b> rest.</i></td></tr>
<tr><td><b>had better + V1</b></td><td>คำเตือนแรง (ถ้าไม่ทำจะมีผลเสีย) — ไม่มี to</td><td><i>You'<b>d better</b> leave now or you'll miss the bus.</i> · ปฏิเสธ: <i>You'd better <b>not</b> be late.</i></td></tr>
<tr><td><b>should have + V3</b></td><td>ควรทำในอดีตแต่ไม่ได้ทำ (ตำหนิ/เสียดาย)</td><td><i>You <b>should have told</b> me earlier.</i></td></tr>
<tr><td><b>shouldn't have + V3</b></td><td>ไม่ควรทำแต่ทำไปแล้ว</td><td><i>I <b>shouldn't have eaten</b> so much.</i></td></tr>
<tr><td><b>It's (high) time + V2</b></td><td>ได้เวลาแล้วที่ควร...</td><td><i>It's time we <b>went</b> home.</i></td></tr></table>
<p class="note">💡 ought to ปฏิเสธ: <b>ought not to</b> · had better ปฏิเสธ: <b>had better not</b> (✗ hadn't better)</p>`,
      quiz: [
        ["You look pale. You ______ see a doctor.", ["should", "had to", "must have", "would"], "แนะนำ → should"],
        ["You'd better ______ late again, or the teacher will be angry.", ["not be", "not to be", "don't be", "be not"], "had better not + V1"],
        ["I failed the test. I ______ harder.", ["should have studied", "should study", "must have studied", "had better study"], "เสียดายอดีต → should have V3"],
        ["You ______ shouted at her. She was only trying to help.", ["shouldn't have", "mustn't", "don't have to", "hadn't better"], "ไม่ควรทำแต่ทำแล้ว"],
        ["It's late. It's time we ______ home.", ["went", "go", "going", "will go"], "It's time + V2"],
        ["You ought ______ more vegetables.", ["to eat", "eat", "eating", "eaten"], "ought to + V1"]
      ] },
    { id: "deduction-present", title: "Deduction (ปัจจุบัน): must / might / can't", html: `
<p>ใช้ <b>คาดเดาอย่างมีเหตุผล</b> จากหลักฐาน (ไม่ใช่ความจำเป็น!)</p>
<table class="tbl"><tr><th>ความมั่นใจ</th><th>Modal + V1</th><th>ตัวอย่าง</th></tr>
<tr><td>~95% ใช่แน่ๆ</td><td><b>must</b></td><td><i>She's been working all day. She <b>must be</b> tired.</i></td></tr>
<tr><td>~50% อาจจะ</td><td><b>may / might / could</b></td><td><i>He's not here. He <b>might be</b> in the library.</i></td></tr>
<tr><td>~95% ไม่ใช่แน่ๆ</td><td><b>can't / couldn't</b></td><td><i>That <b>can't be</b> Mai — she's in Japan.</i></td></tr></table>
<p>กำลังเกิด: <b>must/might/can't + be + V-ing</b> — <i>The lights are on. They <b>must be studying</b>.</i></p>
<p class="note">⚠️ ตรงข้ามของ must (deduction) คือ <b>can't</b> ไม่ใช่ mustn't: ✗ <i>He mustn't be at home.</i> → ✓ <i>He can't be at home.</i></p>`,
      quiz: [
        ["She's won every match this season. She ______ be a very good player.", ["must", "can't", "mustn't", "should"], "มั่นใจว่าใช่ → must"],
        ["That ______ be the right answer — it doesn't make sense.", ["can't", "must", "mustn't", "should"], "มั่นใจว่าไม่ใช่ → can't"],
        ["I'm not sure where Ben is. He ______ be at the gym.", ["might", "must", "can't", "had to"], "ไม่แน่ใจ → might"],
        ["The phone's ringing. It ______ be my mum — she said she'd call at 8.", ["must", "can't", "mustn't", "needn't"], "มีหลักฐานชัด → must"],
        ["They're not answering. They ______ be sleeping.", ["might", "mustn't", "needn't", "shouldn't"], "อาจกำลังนอน → might be V-ing"],
        ["He's only 15. He ______ be a university student.", ["can't", "mustn't", "must", "doesn't have to"], "เป็นไปไม่ได้ → can't (ไม่ใช่ mustn't)"]
      ] },
    { id: "deduction-past", title: "Deduction (อดีต): must have / might have / can't have", html: `
<p>คาดเดาเหตุการณ์ในอดีต: <b>modal + have + V3</b></p>
<table class="tbl"><tr><th>ความมั่นใจ</th><th>รูป</th><th>ตัวอย่าง</th></tr>
<tr><td>ใช่แน่ๆ</td><td><b>must have + V3</b></td><td><i>The ground is wet. It <b>must have rained</b>.</i></td></tr>
<tr><td>อาจจะ</td><td><b>may / might / could have + V3</b></td><td><i>She's late. She <b>might have missed</b> the bus.</i></td></tr>
<tr><td>ไม่ใช่แน่ๆ</td><td><b>can't / couldn't have + V3</b></td><td><i>He <b>can't have seen</b> me — I was hiding.</i></td></tr></table>
<h4>could have — สองความหมาย</h4>
<p>1) อาจจะเกิดแล้ว (deduction): <i>The letter <b>could have</b> got lost.</i><br>2) ทำได้แต่ไม่ได้ทำ: <i>You <b>could have</b> called me!</i></p>
<h4>สรุปเปรียบเทียบ modal + have + V3</h4>
<p><b>must have</b> (แน่ใจว่าเกิด) · <b>should have</b> (ควรทำแต่ไม่ได้ทำ) · <b>needn't have</b> (ทำโดยไม่จำเป็น) · <b>could have</b> (ทำได้แต่ไม่ได้ทำ / อาจเกิด) · <b>can't have</b> (แน่ใจว่าไม่เกิด)</p>`,
      quiz: [
        ["The streets are wet. It ______ during the night.", ["must have rained", "must rain", "can't have rained", "should have rained"], "หลักฐานชัด → must have V3"],
        ["She ______ the email — she replied to it an hour ago.", ["must have read", "can't have read", "might read", "needn't have read"], "ตอบแล้ว = อ่านแน่"],
        ["He ______ the exam. He didn't study at all!", ["can't have passed", "must have passed", "should pass", "needn't pass"], "แน่ใจว่าไม่ผ่าน"],
        ["I'm not sure why she didn't come. She ______ ill.", ["might have been", "must be", "can't have been", "should have been"], "ไม่แน่ใจ → might have been"],
        ["I can't find my keys. I ______ them at school.", ["may have left", "must leave", "can't leave", "should leave"], "อาจจะทิ้งไว้"],
        ["The window is broken and there's a ball on the floor. Someone ______ a ball through it.", ["must have kicked", "can't have kicked", "needn't have kicked", "should kick"], "หลักฐานชัด"]
      ] }
  ],

  articles: [
    { id: "a-an", title: "a vs an (ดูที่เสียง ไม่ใช่ตัวอักษร)", html: `
<p><b>an</b> หน้าคำที่ขึ้นต้นด้วย <b>เสียงสระ</b> · <b>a</b> หน้าคำที่ขึ้นต้นด้วย <b>เสียงพยัญชนะ</b></p>
<table class="tbl"><tr><th>a (เสียงพยัญชนะ)</th><th>an (เสียงสระ)</th></tr>
<tr><td>a <b>u</b>niversity (/juː/), a <b>u</b>niform, a <b>Eu</b>ropean, a <b>o</b>ne-way ticket (/w/), a <b>h</b>ospital</td><td>an <b>h</b>our (h ไม่ออกเสียง), an <b>h</b>onest man, an <b>h</b>onour, an <b>u</b>mbrella, an <b>MRI</b> (/em/), an <b>X</b>-ray (/eks/), an <b>FBI</b> agent</td></tr></table>
<p class="note">💡 ตัวย่อที่อ่านทีละตัว: ดูเสียงของตัวอักษรแรก — F, H, L, M, N, R, S, X ออกเสียงขึ้นต้นด้วยสระ (/ef/, /eɪtʃ/, /el/...) → <b>an</b> MBA, <b>an</b> SOS, <b>an</b> NGO · แต่ <b>a</b> UN report (/juː/), <b>a</b> BBC show</p>`,
      quiz: [
        ["She is studying at ______ university in the UK.", ["a", "an", "the", "Ø"], "university ขึ้นต้นเสียง /j/ → a"],
        ["The test took ______ hour.", ["an", "a", "the", "Ø"], "hour (h ไม่ออกเสียง) → an"],
        ["The doctor ordered ______ MRI scan.", ["an", "a", "the", "Ø"], "M อ่าน /em/ → an"],
        ["He is ______ honest person.", ["an", "a", "the", "Ø"], "honest (h ไม่ออกเสียง) → an"],
        ["I bought ______ one-way ticket.", ["a", "an", "the", "Ø"], "one ขึ้นต้นเสียง /w/ → a"],
        ["She works for ______ NGO that helps refugees.", ["an", "a", "the", "Ø"], "N อ่าน /en/ → an"]
      ] },
    { id: "a-vs-the", title: "a/an vs the", html: `
<table class="tbl"><tr><th>a / an</th><th>the</th></tr>
<tr><td>กล่าวถึงครั้งแรก / ไม่เจาะจง</td><td>กล่าวถึงแล้ว / ทั้งสองฝ่ายรู้ว่าอันไหน</td></tr>
<tr><td><i>I saw <b>a</b> dog.</i></td><td><i><b>The</b> dog was barking.</i></td></tr>
<tr><td>บอกอาชีพ/ประเภท: <i>She is <b>a</b> doctor.</i></td><td>มีหนึ่งเดียว: <i><b>the</b> sun, <b>the</b> moon, <b>the</b> internet, <b>the</b> environment</i></td></tr>
<tr><td>"ต่อ": <i>three times <b>a</b> day, 100 km <b>an</b> hour</i></td><td>ระบุด้วยวลี/อนุประโยค: <i><b>the</b> book <u>on the table</u>, <b>the</b> man <u>who called</u></i></td></tr>
<tr><td></td><td>ขั้นสุด/ลำดับที่: <i><b>the</b> best, <b>the</b> first, <b>the</b> only, <b>the</b> same</i></td></tr>
<tr><td></td><td>เครื่องดนตรี: <i>play <b>the</b> piano</i> · สิ่งประดิษฐ์/ชนิดทั่วไป: <i><b>The</b> computer has changed our lives.</i></td></tr></table>`,
      quiz: [
        ["I bought a shirt and a jacket. ______ jacket was expensive.", ["The", "A", "An", "Ø"], "กล่าวถึงแล้ว → the"],
        ["My sister is ______ engineer.", ["an", "the", "a", "Ø"], "บอกอาชีพ + เสียงสระ → an"],
        ["Take this tablet three times ______ day.", ["a", "the", "an", "per the"], "ต่อ → a day"],
        ["She plays ______ violin beautifully.", ["the", "a", "an", "Ø"], "เครื่องดนตรี → the"],
        ["Who is ______ man standing by the door?", ["the", "a", "an", "Ø"], "ระบุเจาะจงด้วยวลี → the"],
        ["This is ______ same problem we had last week.", ["the", "a", "an", "Ø"], "the same"]
      ] },
    { id: "zero", title: "Zero article (ไม่ใส่ article)", html: `
<p>ไม่ใส่ article เมื่อพูดถึงสิ่งต่างๆ <b>ในความหมายทั่วไป</b></p>
<ul><li>นามพหูพจน์ทั่วไป: <i><b>Doctors</b> work long hours.</i> (หมอทั่วไป) vs <i><b>The doctors</b> at this hospital...</i> (เจาะจง)</li>
<li>นามนับไม่ได้ทั่วไป: <i><b>Water</b> is essential. <b>Information</b> is power.</i> vs <i><b>The water</b> in this bottle...</i></li>
<li>นามธรรม: <i><b>Health</b> is more important than <b>money</b>.</i></li>
<li>ภาษา วิชา กีฬา: <i>I study <b>biology</b>. She speaks <b>Thai</b>. He plays <b>football</b>.</i></li>
<li>มื้ออาหาร: <i>have <b>breakfast/lunch/dinner</b></i></li>
<li>วิธีเดินทาง: <i>by <b>bus</b>, by <b>train</b>, on <b>foot</b></i></li>
<li>โรคทั่วไปส่วนใหญ่: <i><b>cancer</b>, <b>diabetes</b>, <b>malaria</b></i> (แต่ <i>a cold, a headache, the flu/flu</i>)</li></ul>
<p class="note">💡 ทดสอบ: แปลว่า "...ทั้งหมดโดยทั่วไป" → ไม่ใส่ ; มีวลีระบุ "...ที่..." → ใส่ the</p>`,
      quiz: [
        ["______ is important for growing children.", ["Calcium", "The calcium", "A calcium", "An calcium"], "นามนับไม่ได้ทั่วไป → ไม่ใส่"],
        ["______ in this report are very interesting.", ["The results", "Results", "A results", "Result"], "เจาะจง (in this report) → the"],
        ["She goes to school ______.", ["by bus", "by a bus", "by the bus", "in bus"], "by + ยานพาหนะ ไม่ใส่ article"],
        ["I'm studying ______ at university.", ["chemistry", "the chemistry", "a chemistry", "an chemistry"], "วิชา → ไม่ใส่"],
        ["______ can be treated more successfully if it is found early.", ["Cancer", "The cancer", "A cancer", "An cancer"], "ชื่อโรคทั่วไป → ไม่ใส่"],
        ["I've got ______ terrible headache.", ["a", "the", "Ø", "an"], "a headache (นับได้)"]
      ] },
    { id: "places", title: "the กับชื่อเฉพาะ / สถานที่", html: `
<table class="tbl"><tr><th>ใส่ the</th><th>ไม่ใส่ the</th></tr>
<tr><td>แม่น้ำ ทะเล มหาสมุทร คลอง: <i>the Chao Phraya, the Pacific, the Red Sea</i></td><td>ทวีป ประเทศ เมือง ถนน ส่วนใหญ่: <i>Asia, Thailand, Bangkok, Silom Road</i></td></tr>
<tr><td>เทือกเขา หมู่เกาะ: <i>the Alps, the Himalayas, the Maldives</i></td><td>ภูเขาลูกเดียว เกาะเดียว ทะเลสาบ: <i>Mount Everest, Phuket, Lake Victoria</i></td></tr>
<tr><td>ประเทศที่มี Republic/Kingdom/States/พหูพจน์: <i>the UK, the USA, the Netherlands, the Philippines</i></td><td></td></tr>
<tr><td>ทะเลทราย: <i>the Sahara</i></td><td></td></tr>
<tr><td>สถานที่/องค์กรที่มี of: <i>the University of Oxford, the Bank of Thailand</i></td><td>ชื่อที่ขึ้นต้นด้วยชื่อคน/สถานที่: <i>Mahidol University, Siriraj Hospital, Chulalongkorn University</i></td></tr>
<tr><td>หนังสือพิมพ์ โรงแรม พิพิธภัณฑ์: <i>the Bangkok Post, the Louvre, the Hilton</i></td><td></td></tr>
<tr><td>ทิศ/ภูมิภาค: <i>the north, the Middle East</i></td><td>ทิศที่เป็นส่วนของชื่อ: <i>North America, South Africa</i></td></tr></table>`,
      quiz: [
        ["______ Mekong flows through six countries.", ["The", "A", "Ø", "An"], "ชื่อแม่น้ำ → the"],
        ["She was born in ______ Philippines.", ["the", "Ø", "a", "an"], "ประเทศพหูพจน์ → the"],
        ["Have you ever climbed ______ Mount Fuji?", ["Ø", "the", "a", "an"], "ภูเขาลูกเดียว → ไม่ใส่"],
        ["He studies at ______ Mahidol University.", ["Ø", "the", "a", "an"], "ชื่อขึ้นต้นด้วยชื่อเฉพาะ → ไม่ใส่"],
        ["She got a scholarship to ______ University of Cambridge.", ["the", "Ø", "a", "an"], "The University of..."],
        ["Chiang Mai is in ______ north of Thailand.", ["the", "Ø", "a", "an"], "ทิศ/ภูมิภาค → the north"]
      ] },
    { id: "institutions", title: "school / hospital / bed & สำนวนตายตัว", html: `
<p>สถานที่บางแห่ง: <b>ไม่ใส่ article</b> เมื่อไปตาม <b>หน้าที่หลัก</b> ของสถานที่ · ใส่ <b>the</b> เมื่อไปด้วยเหตุผลอื่น</p>
<table class="tbl"><tr><th>ไปตามหน้าที่ (Ø)</th><th>ไปด้วยเหตุผลอื่น (the)</th></tr>
<tr><td><i>go to <b>school</b></i> (ไปเรียน)</td><td><i>go to <b>the school</b> to meet the teacher</i></td></tr>
<tr><td><i>be in <b>hospital</b></i> (BrE: นอนรักษาตัว)</td><td><i>visit my aunt in <b>the hospital</b></i> (AmE ใช้ the hospital ทั้งสองแบบ)</td></tr>
<tr><td><i>go to <b>bed</b></i> (ไปนอน)</td><td><i>sit on <b>the bed</b></i></td></tr>
<tr><td><i>go to <b>prison</b> / <b>church</b> / <b>university</b></i></td><td><i>go to <b>the prison</b> to visit someone</i></td></tr>
<tr><td><i>go <b>home</b></i> (ไม่มี to!)</td><td></td></tr></table>
<h4>สำนวนตายตัวที่ควรจำ</h4>
<p><b>ไม่ใส่:</b> at night, at home, at work, by chance, in fact, on time, in time, at first, in public · <b>ใส่ the:</b> in the morning/afternoon/evening, at the moment, at the same time, on the other hand, in the end, the day after tomorrow · <b>ใส่ a:</b> a lot of, a few, a little, as a result, in a hurry, once a week</p>`,
      quiz: [
        ["My grandmother has been in ______ hospital for a week. (BrE, นอนรักษาตัว)", ["Ø", "the", "a", "an"], "ไปตามหน้าที่ (BrE) → ไม่ใส่"],
        ["I usually go to ______ bed at 11 p.m.", ["Ø", "the", "a", "an"], "go to bed (ไปนอน)"],
        ["What time do you usually get ______?", ["home", "to home", "to the home", "at home"], "get/go home ไม่มี to"],
        ["I'm busy at ______ moment.", ["the", "a", "Ø", "an"], "at the moment"],
        ["My parents went to ______ school to talk to my teacher.", ["the", "Ø", "a", "an"], "ไปด้วยเหตุผลอื่น → the"],
        ["______ result, the experiment had to be repeated.", ["As a", "As the", "As", "As an"], "as a result"]
      ] }
  ],

  comparison: [
    { id: "forms", title: "การสร้างขั้นกว่า/ขั้นสุด", html: `
<table class="tbl"><tr><th>รูปคำ</th><th>ขั้นกว่า</th><th>ขั้นสุด</th></tr>
<tr><td>1 พยางค์: tall, fast</td><td>taller, faster</td><td>the tallest, the fastest</td></tr>
<tr><td>ลงท้าย e: large</td><td>larger</td><td>the largest</td></tr>
<tr><td>สระเดียว + พยัญชนะเดียว: big, hot, thin</td><td>bigger, hotter (ซ้ำตัวท้าย)</td><td>the biggest, the hottest</td></tr>
<tr><td>2 พยางค์ลงท้าย -y: easy, happy, busy</td><td>easier, happier</td><td>the easiest, the happiest</td></tr>
<tr><td>2 พยางค์อื่นๆ / 3+ พยางค์: careful, important</td><td>more careful, more important</td><td>the most careful, the most important</td></tr>
<tr><td>2 พยางค์บางคำได้ทั้งสองแบบ: clever, narrow, quiet, simple, gentle</td><td>cleverer / more clever</td><td>the cleverest / the most clever</td></tr>
<tr><td>Adverb -ly: quickly, carefully</td><td>more quickly</td><td>the most quickly</td></tr></table>
<h4>ผิดปกติ</h4>
<p>good/well – better – best · bad/badly – worse – worst · much/many – more – most · little – less – least · far – farther/further – farthest/furthest</p>
<p class="note">💡 <b>further</b> = เพิ่มเติม (further information, further research) · farther/further = ไกลกว่า (ระยะทาง)<br>💡 ห้ามใช้ซ้อน: ✗ <i>more better, most biggest</i></p>`,
      quiz: [
        ["This exercise is ______ than the last one.", ["easier", "more easy", "easyer", "most easy"], "-y → -ier"],
        ["Today is the ______ day of the year so far.", ["hottest", "hotest", "most hot", "hotter"], "สระเดียว + พยัญชนะเดียว → ซ้ำตัวท้าย"],
        ["Your essay is much ______ than mine.", ["better", "more better", "gooder", "best"], "good → better"],
        ["For ______ information, please visit our website.", ["further", "farther", "furthest", "more far"], "further = เพิ่มเติม"],
        ["She drives ______ than her brother.", ["more carefully", "carefullier", "more careful", "most carefully"], "adverb -ly → more + adv"],
        ["This is the ______ important part of the experiment.", ["most", "more", "much", "very"], "3 พยางค์ขั้นสุด → the most"]
      ] },
    { id: "equal", title: "as...as / not as...as / the same as / similar to", html: `
<table class="tbl"><tr><th>โครงสร้าง</th><th>ความหมาย</th><th>ตัวอย่าง</th></tr>
<tr><td><b>as + adj/adv + as</b></td><td>เท่ากับ</td><td><i>She is <b>as tall as</b> her mother.</i></td></tr>
<tr><td><b>not as/so + adj + as</b></td><td>ไม่...เท่า (= น้อยกว่า)</td><td><i>This test is<b>n't as hard as</b> the last one.</i></td></tr>
<tr><td><b>twice / three times + as...as</b></td><td>เป็น...เท่า</td><td><i>Her salary is <b>twice as high as</b> mine.</i></td></tr>
<tr><td><b>as many/much + noun + as</b></td><td>จำนวนเท่ากับ</td><td><i>I don't have <b>as much time as</b> you.</i></td></tr>
<tr><td><b>the same + noun + as</b></td><td>เหมือนกับ</td><td><i>She is <b>the same age as</b> me.</i></td></tr>
<tr><td><b>similar to / different from</b></td><td>คล้าย/ต่างจาก</td><td><i>My answer is <b>similar to</b> yours.</i></td></tr>
<tr><td><b>like / alike</b></td><td>เหมือน (like + noun ; A and B are alike)</td><td><i>She looks <b>like</b> her father. They look <b>alike</b>.</i></td></tr></table>
<p class="note">💡 the same <b>as</b> (✗ the same with) · different <b>from</b> (BrE ใช้ to ได้; than ใช้ใน AmE แต่ข้อสอบใช้ from)</p>`,
      quiz: [
        ["My brother is ______ me.", ["as tall as", "as taller as", "so tall than", "as tall than"], "as + adj + as"],
        ["This phone costs ______ that one. (2 เท่า)", ["twice as much as", "twice more as", "as twice much as", "two times much than"], "twice as much as"],
        ["She is the same age ______ me.", ["as", "with", "than", "like"], "the same ... as"],
        ["Chemistry isn't ______ difficult as physics for me.", ["as", "more", "than", "too"], "not as ... as"],
        ["My opinion is very different ______ yours.", ["from", "than", "with", "as"], "different from"],
        ["The twins look exactly ______.", ["alike", "like", "same", "as"], "A and B look alike (ไม่มีกรรมตาม)"]
      ] },
    { id: "modifying", title: "ขยายขั้นกว่า & โครงสร้างพิเศษ", html: `
<h4>ขยายขั้นกว่า</h4>
<p>มาก: <b>much, far, a lot, considerably, significantly</b> + comparative · น้อย: <b>a bit, a little, slightly</b></p>
<p><i>Online learning is <b>far more</b> flexible.</i> · <i>The new drug is <b>slightly</b> cheaper.</i> (✗ <u>very</u> cheaper)</p>
<p>ขยายขั้นสุด: <b>by far</b> the best · <b>easily</b> the most popular · the best <b>by a long way</b></p>
<h4>The + comparative, the + comparative (ยิ่ง...ยิ่ง)</h4>
<p><i><b>The more</b> you practise, <b>the better</b> you become.</i> · <i><b>The older</b> we get, <b>the less</b> we sleep.</i> · <i><b>The sooner, the better.</b></i></p>
<h4>Comparative + and + comparative (มากขึ้นเรื่อยๆ)</h4>
<p><i>It's getting <b>hotter and hotter</b>.</i> · <i>English is becoming <b>more and more</b> important.</i></p>
<h4>ขั้นสุด + in / of / that-clause</h4>
<p><i>the tallest building <b>in</b> the world</i> (สถานที่/กลุ่ม) · <i>the best <b>of</b> all</i> · <i>the best film <b>(that) I've ever seen</b></i> (+ Present Perfect)</p>`,
      quiz: [
        ["The new version is ______ better than the old one.", ["much", "very", "more", "most"], "ขยายขั้นกว่า → much"],
        ["The more you read, ______ your vocabulary becomes.", ["the richer", "richer", "the richest", "more rich"], "The ..., the ..."],
        ["Air pollution in the city is getting ______.", ["worse and worse", "bad and bad", "worst and worst", "more and worse"], "comparative and comparative"],
        ["She is by far ______ student in the class.", ["the best", "better", "the better", "best of"], "by far + ขั้นสุด"],
        ["It's the most interesting book I ______.", ["have ever read", "ever read", "had never read", "am reading ever"], "ขั้นสุด + I have ever V3"],
        ["Mount Everest is the highest mountain ______ the world.", ["in", "of", "at", "on"], "ขั้นสุด + in + สถานที่"]
      ] },
    { id: "fewer-less", title: "fewer / less / more + noun", html: `
<table class="tbl"><tr><th></th><th>นามนับได้ (พหูพจน์)</th><th>นามนับไม่ได้</th></tr>
<tr><td>มากกว่า</td><td><b>more</b> students</td><td><b>more</b> time</td></tr>
<tr><td>น้อยกว่า</td><td><b>fewer</b> students</td><td><b>less</b> time</td></tr>
<tr><td>มากที่สุด</td><td><b>the most</b> students</td><td><b>the most</b> time</td></tr>
<tr><td>น้อยที่สุด</td><td><b>the fewest</b> students</td><td><b>the least</b> time</td></tr></table>
<p><i>Eat <b>less</b> sugar and <b>fewer</b> snacks.</i> · <i>There were <b>fewer</b> cases this year.</i></p>
<p class="note">💡 ภาษาพูดคนมักใช้ less กับนามนับได้ แต่ในข้อสอบและงานเขียนทางการให้ใช้ <b>fewer</b> ; ข้อยกเว้น: เวลา เงิน ระยะทาง มองเป็นก้อนเดียว → <i><b>less than</b> 10 minutes / 100 baht / 5 km</i></p>
<h4>less + adjective</h4>
<p>ตรงข้ามของ more + adj: <i>This method is <b>less expensive</b> (= cheaper).</i> · <i>the <b>least</b> expensive option</i></p>`,
      quiz: [
        ["There are ______ students in the class this year.", ["fewer", "less", "least", "little"], "students นับได้ → fewer"],
        ["You should spend ______ time on social media.", ["less", "fewer", "few", "lesser"], "time นับไม่ได้ → less"],
        ["The journey took ______ than an hour.", ["less", "fewer", "few", "least"], "เวลามองเป็นก้อน → less than"],
        ["Which country has ______ people per square kilometre?", ["the fewest", "the least", "less", "fewer than"], "นับได้ ขั้นสุดน้อย → the fewest"],
        ["This option is ______ expensive than the others. (ถูกกว่า)", ["less", "fewer", "more few", "least"], "less + adj"],
        ["We need ______ information before we decide.", ["more", "many", "fewer", "much more of"], "information นับไม่ได้ → more"]
      ] }
  ]
});
