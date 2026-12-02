/* Grammar — in-depth subtopics (part 4: Inversion & Emphasis, Conjunctions vs Connectors).
   Quiz format: [question, [CORRECT first, ...wrong], explanation] */
window.GRAMMAR_SUBS = Object.assign(window.GRAMMAR_SUBS || {}, {

  inversion: [
    { id: "negative", title: "Never / Rarely / Seldom / Little", html: `
<p><b>หลักการ:</b> เมื่อคำเชิงปฏิเสธ/จำกัดขึ้นต้นประโยค → สลับ <b>กริยาช่วย + ประธาน</b> เหมือนประโยคคำถาม</p>
<table class="tbl"><tr><th>ปกติ</th><th>Inversion</th></tr>
<tr><td>I have never seen such chaos.</td><td><b>Never have I seen</b> such chaos.</td></tr>
<tr><td>Students rarely get full marks.</td><td><b>Rarely do students get</b> full marks. (เติม do/does/did)</td></tr>
<tr><td>We seldom eat out.</td><td><b>Seldom do we eat</b> out.</td></tr>
<tr><td>He little knew what would happen.</td><td><b>Little did he know</b> what would happen. (เขาแทบไม่รู้เลย)</td></tr>
<tr><td>I had never felt so nervous before.</td><td><b>Never before had I felt</b> so nervous.</td></tr>
<tr><td>You can find this nowhere else.</td><td><b>Nowhere else can you find</b> this.</td></tr></table>
<h4>วิธีสลับ</h4>
<ul><li>มีกริยาช่วย (have, will, can, is...) → ย้ายมาหน้าประธาน</li>
<li>ไม่มีกริยาช่วย (Present/Past Simple) → ใส่ <b>do/does/did</b> + V1</li>
<li>verb to be → สลับ be: <i>Rarely <b>is he</b> late.</i></li></ul>`,
      quiz: [
        ["Never ______ such a beautiful sunset.", ["have I seen", "I have seen", "I saw", "did I saw"], "Never + have I + V3"],
        ["Rarely ______ late for class.", ["is she", "she is", "does she", "she does"], "verb to be → สลับ is she"],
        ["Seldom ______ to bed before midnight.", ["do they go", "they go", "they do go", "go they"], "Present Simple → do + S + V1"],
        ["Little ______ that she would become famous.", ["did she know", "she knew", "knew she", "she did know"], "Past Simple → did + S + V1"],
        ["Nowhere else ______ find such delicious food.", ["will you", "you will", "you can", "you"], "สลับ will you"],
        ["Never before ______ so nervous.", ["had I felt", "I had felt", "I felt", "did I felt"], "Past Perfect → had I + V3"]
      ] },
    { id: "not-only", title: "Not only / No sooner / Hardly / Scarcely", html: `
<h4>Not only ... but (also)</h4>
<p><i><b>Not only is</b> the course free, <b>but</b> it <b>also</b> includes lunch.</i> — สลับเฉพาะส่วนแรก</p>
<p><i><b>Not only did</b> he pass, <b>but</b> he <b>also</b> got the highest score.</i></p>
<h4>No sooner ... than / Hardly ... when / Scarcely ... when (= ทันทีที่...ก็)</h4>
<p>ปกติใช้ <b>Past Perfect</b> ในส่วนแรก + Past Simple ในส่วนหลัง</p>
<ul><li><i><b>No sooner had</b> I sat down <b>than</b> the phone rang.</i></li>
<li><i><b>Hardly had</b> the lecture started <b>when</b> the lights went out.</i></li>
<li><i><b>Scarcely had</b> we arrived <b>when</b> it began to rain.</i></li></ul>
<p class="note">💡 จับคู่ให้ถูก: <b>No sooner → than</b> · <b>Hardly/Scarcely/Barely → when</b> (หรือ before)</p>`,
      quiz: [
        ["Not only ______ intelligent, but she is also hardworking.", ["is she", "she is", "does she", "she"], "Not only → is she"],
        ["No sooner had I left the house ______ it started to rain.", ["than", "when", "then", "that"], "No sooner ... than"],
        ["Hardly had the match started ______ it was cancelled.", ["when", "than", "then", "so"], "Hardly ... when"],
        ["Not only ______ the exam, but he also won a scholarship.", ["did he pass", "he passed", "passed he", "he did pass"], "Past Simple → did he pass"],
        ["Scarcely ______ the room when the alarm went off.", ["had she entered", "she had entered", "did she entered", "she entered"], "Scarcely + had + S + V3"],
        ["No sooner ______ the results than she called her parents.", ["had she received", "she had received", "did she received", "she received"], "No sooner had + S + V3"]
      ] },
    { id: "only-not-until", title: "Only after / Only when / Not until / Under no circumstances", html: `
<h4>Only + เวลา/วลี/อนุประโยค → สลับในประโยคหลัก</h4>
<ul><li><i><b>Only after</b> the test <b>did I realise</b> my mistake.</i></li>
<li><i><b>Only when</b> you finish <b>can you</b> leave.</i> (สลับที่ประโยคหลัก ไม่ใช่ประโยค when)</li>
<li><i><b>Only then did</b> she understand.</i></li>
<li><i><b>Only by</b> practising every day <b>will you</b> improve.</i></li></ul>
<h4>Not until (= ไม่...จนกระทั่ง)</h4>
<p><i>I didn't understand until he explained.</i> → <i><b>Not until</b> he explained <b>did I understand</b>.</i></p>
<h4>วลีปฏิเสธอื่นๆ</h4>
<p><b>Under no circumstances / On no account / In no way / At no time</b> + กริยาช่วย + ประธาน</p>
<p><i><b>Under no circumstances should you</b> share your password.</i> · <i><b>At no time was</b> the patient in danger.</i></p>
<p class="note">💡 ⚠️ "Only" ที่ขยายประธานไม่ต้องสลับ: <i><b>Only students</b> can enter.</i> (ไม่ใช่ Only can students)</p>`,
      quiz: [
        ["Only after I got home ______ that I had lost my wallet.", ["did I realise", "I realised", "I did realise", "realised I"], "Only after + clause → สลับประโยคหลัก"],
        ["Not until the end of the film ______ who the killer was.", ["did we find out", "we found out", "found we out", "we did find out"], "Not until → did we"],
        ["Under no circumstances ______ open this door.", ["should you", "you should", "you can", "do you should"], "Under no circumstances → should you"],
        ["Only by working together ______ solve this problem.", ["can we", "we can", "we could", "do we can"], "Only by → can we"],
        ["Which sentence does NOT need inversion?", ["Only members can use the gym.", "Only then did she cry.", "Only when it rains does the roof leak.", "Only after dinner did he call."], "Only ขยายประธาน → ไม่สลับ"],
        ["At no time ______ in any danger.", ["were the children", "the children were", "did the children", "the children"], "At no time + be + S"]
      ] },
    { id: "so-such", title: "So / Such / Neither / Nor inversion", html: `
<h4>So + adj ... that / Such + be ... that (เน้นมาก, ทางการ)</h4>
<p><i>The pain was <b>so</b> severe <b>that</b> he fainted.</i> → <i><b>So severe was the pain that</b> he fainted.</i></p>
<p><i>Her talent is such that...</i> → <i><b>Such was her talent that</b> she won every competition.</i></p>
<h4>So / Neither / Nor (ตอบรับว่า "ก็เหมือนกัน")</h4>
<table class="tbl"><tr><th>ประโยคบอกเล่า → So</th><th>ประโยคปฏิเสธ → Neither / Nor</th></tr>
<tr><td>"I love chemistry." "<b>So do I</b>."</td><td>"I don't like coffee." "<b>Neither do I</b>." / "<b>Nor do I</b>."</td></tr>
<tr><td>"She has finished." "<b>So have I</b>."</td><td>"He can't swim." "<b>Neither can I</b>."</td></tr>
<tr><td>"I was tired." "<b>So was I</b>."</td><td>"I didn't go." "<b>Nor did she</b>."</td></tr></table>
<p class="note">💡 ใช้กริยาช่วยให้ตรง tense ของประโยคแรก ; ภาษาพูดอาจตอบ "Me too / Me neither" ได้</p>`,
      quiz: [
        ["\"I'm really tired.\" \"So ______ I.\"", ["am", "do", "have", "did"], "be → So am I"],
        ["\"I didn't understand the lecture.\" \"______ did I.\"", ["Neither", "So", "Either", "Too"], "ปฏิเสธ → Neither did I"],
        ["\"She has visited Japan.\" \"So ______ my brother.\"", ["has", "does", "is", "did"], "has visited → So has"],
        ["______ was the storm that all flights were cancelled.", ["Such", "So", "Very", "Too"], "Such + be + S + that"],
        ["So difficult ______ that nobody finished it.", ["was the exam", "the exam was", "did the exam", "the exam"], "So + adj + be + S"],
        ["\"I can't drive.\" \"Nor ______ I.\"", ["can", "do", "am", "can't"], "Nor + กริยาช่วยบอกเล่า"]
      ] },
    { id: "cleft", title: "Cleft Sentences: It is ... that / What ... is", html: `
<p>ใช้ <b>เน้น</b> ส่วนใดส่วนหนึ่งของประโยค (พบมากใน Writing ระดับ B2–C1)</p>
<h4>It-cleft: It + be + ส่วนที่เน้น + that/who</h4>
<p>ประโยคเดิม: <i>Fleming discovered penicillin in 1928.</i></p>
<ul><li>เน้นคน: <i><b>It was Fleming who</b> discovered penicillin.</i></li>
<li>เน้นสิ่ง: <i><b>It was penicillin that</b> Fleming discovered.</i></li>
<li>เน้นเวลา: <i><b>It was in 1928 that</b> Fleming discovered penicillin.</i></li></ul>
<h4>What-cleft (wh-cleft): What + clause + be + ส่วนที่เน้น</h4>
<ul><li><i>I need more sleep.</i> → <i><b>What I need is</b> more sleep.</i></li>
<li><i>The heat surprised me.</i> → <i><b>What surprised me was</b> the heat.</i></li>
<li>เน้นการกระทำ: <i><b>What she did was</b> (to) call the ambulance.</i></li></ul>
<h4>The thing / The reason / All</h4>
<p><i><b>The reason (why)</b> I study medicine <b>is that</b> I want to help people.</i> (✗ is because — ในงานเขียนทางการ)<br><i><b>All</b> I want <b>is</b> a good night's sleep.</i></p>`,
      quiz: [
        ["______ my sister who told me the news.", ["It was", "What was", "That was", "There was"], "It-cleft เน้นคน"],
        ["What I really need ______ a holiday.", ["is", "are", "it is", "that"], "What-clause + is"],
        ["It was in 2019 ______ she moved to Bangkok.", ["that", "which", "when it", "what"], "It was + เวลา + that"],
        ["______ surprised me most was her kindness.", ["What", "That", "It", "Which"], "What-cleft"],
        ["The reason I'm late ______ my alarm didn't go off.", ["is that", "is because of", "because", "that is"], "The reason ... is that"],
        ["All I want ______ to pass this exam.", ["is", "are", "that", "was being"], "All + clause + is"]
      ] }
  ],

  connectors: [
    { id: "coordinating", title: "Coordinating Conjunctions (FANBOYS)", html: `
<p><b>F</b>or, <b>A</b>nd, <b>N</b>or, <b>B</b>ut, <b>O</b>r, <b>Y</b>et, <b>S</b>o — เชื่อมสองส่วนที่ <b>เท่ากัน</b> (คำ-คำ, วลี-วลี, ประโยค-ประโยค)</p>
<table class="tbl"><tr><th>คำ</th><th>หน้าที่</th><th>ตัวอย่าง</th></tr>
<tr><td>and</td><td>เพิ่มเติม</td><td>She studied hard, <b>and</b> she passed.</td></tr>
<tr><td>but / yet</td><td>ขัดแย้ง (yet ทางการ/แสดงความประหลาดใจ)</td><td>The drug is cheap, <b>yet</b> it is effective.</td></tr>
<tr><td>or</td><td>ทางเลือก</td><td>Hurry up, <b>or</b> you'll be late.</td></tr>
<tr><td>so</td><td>ผลลัพธ์</td><td>It was raining, <b>so</b> we stayed in.</td></tr>
<tr><td>for</td><td>เหตุผล (ทางการ/วรรณกรรม)</td><td>He felt tired, <b>for</b> he had worked all night.</td></tr>
<tr><td>nor</td><td>ปฏิเสธเพิ่ม (สลับกริยาช่วย)</td><td>She didn't call, <b>nor did she</b> write.</td></tr></table>
<h4>เครื่องหมาย</h4>
<p>เชื่อม <b>สองประโยคสมบูรณ์</b> → ใส่ comma หน้า FANBOYS: <i>I was tired<b>,</b> but I finished.</i><br>
เชื่อมแค่คำ/วลี → ไม่ต้องมี comma: <i>She is smart and kind.</i></p>
<h4>Parallel structure</h4>
<p>สิ่งที่เชื่อมต้องเป็นชนิดเดียวกัน: <i>I like <b>reading</b>, <b>swimming</b> and <b>cooking</b>.</i> (✗ reading, to swim and cook)</p>`,
      quiz: [
        ["She was ill, ______ she went to school.", ["yet", "so", "or", "for"], "ขัดแย้ง → yet"],
        ["I didn't have breakfast, ______ I'm hungry.", ["so", "but", "or", "nor"], "ผลลัพธ์ → so"],
        ["Take a jacket, ______ you'll be cold.", ["or", "so", "for", "yet"], "มิฉะนั้น → or"],
        ["He didn't apologise, ______ did he explain.", ["nor", "or", "and", "but"], "ปฏิเสธเพิ่ม + สลับ → nor did he"],
        ["Which sentence has correct parallel structure?", ["She enjoys hiking, swimming and cycling.", "She enjoys hiking, to swim and cycling.", "She enjoys to hike, swimming and cycle.", "She enjoys hiking, swim and to cycle."], "รูปเดียวกันทั้งหมด"],
        ["Which sentence is punctuated correctly?", ["The test was long, but it was easy.", "The test was long but, it was easy.", "The test was long, but, it was easy.", "The test, was long but it was easy."], "comma หน้า but เมื่อเชื่อมสองประโยค"]
      ] },
    { id: "subordinating", title: "Subordinating Conjunctions", html: `
<p>นำ <b>อนุประโยค (dependent clause)</b> ซึ่งอยู่เดี่ยวๆ ไม่ได้ ต้องมีประโยคหลักเสมอ</p>
<table class="tbl"><tr><th>หน้าที่</th><th>คำ</th></tr>
<tr><td>ขัดแย้ง (แม้ว่า)</td><td>although, though, even though, while, whereas (เปรียบต่าง), even if</td></tr>
<tr><td>เหตุผล</td><td>because, since, as, now that</td></tr>
<tr><td>เวลา</td><td>when, while, as, before, after, until, since, as soon as, once</td></tr>
<tr><td>เงื่อนไข</td><td>if, unless, provided that, as long as, in case</td></tr>
<tr><td>จุดประสงค์</td><td>so that, in order that</td></tr>
<tr><td>ผลลัพธ์</td><td>so + adj + that, such + noun + that</td></tr></table>
<h4>เครื่องหมาย</h4>
<p>อนุประโยคขึ้นก่อน → <b>มี comma</b>: <i><b>Although</b> it was late<b>,</b> we continued.</i><br>อนุประโยคอยู่หลัง → ปกติ <b>ไม่มี comma</b>: <i>We continued <b>although</b> it was late.</i></p>
<p class="note">⚠️ <b>Sentence fragment</b>: ✗ <i>Because I was tired.</i> (อยู่เดี่ยวไม่ได้) → ✓ <i>I went to bed early because I was tired.</i><br>⚠️ ห้ามใช้คู่ซ้ำ: ✗ <i>Although ..., but ...</i> · ✗ <i>Because ..., so ...</i></p>
<h4>whereas vs while</h4>
<p>ใช้เปรียบเทียบความต่างของสองสิ่ง: <i>Some students prefer online classes, <b>whereas</b> others prefer face-to-face learning.</i></p>`,
      quiz: [
        ["______ he was tired, he kept studying.", ["Although", "Despite", "However", "But"], "Although + clause"],
        ["I'll wait here ______ you come back.", ["until", "unless", "although", "so that"], "จนกว่า → until"],
        ["She saved money ______ she could study abroad.", ["so that", "because", "although", "unless"], "เพื่อที่จะ → so that"],
        ["Which is a complete sentence?", ["I stayed home because I was sick.", "Because I was sick.", "Although I was sick.", "Since I was sick and tired."], "อนุประโยคอยู่เดี่ยวไม่ได้"],
        ["My brother loves maths, ______ I prefer biology.", ["whereas", "because", "unless", "so that"], "เปรียบความต่าง → whereas"],
        ["Which sentence is correct?", ["Because it rained, the match was cancelled.", "Because it rained, so the match was cancelled.", "Although it rained, but we played.", "It rained, because, the match was cancelled."], "ห้ามใช้คู่ซ้ำ because...so"]
      ] },
    { id: "sentence-connectors", title: "Sentence Connectors & เครื่องหมายวรรคตอน", html: `
<p>Sentence connectors (however, therefore, moreover, nevertheless, consequently, furthermore, in addition...) เป็น <b>adverb</b> ไม่ใช่ conjunction — <b>ไม่สามารถเชื่อมสองประโยคด้วย comma ได้</b></p>
<h4>3 วิธีที่ถูกต้อง</h4>
<ol><li>ขึ้นประโยคใหม่: <i>The drug works. <b>However,</b> it is expensive.</i></li>
<li>ใช้ semicolon: <i>The drug works<b>; however,</b> it is expensive.</i></li>
<li>วางกลางประโยค (มี comma ล้อม): <i>The drug, <b>however,</b> is expensive.</i></li></ol>
<h4>❌ Comma splice (ผิดบ่อยที่สุด)</h4>
<p>✗ <i>The drug works, however it is expensive.</i><br>✗ <i>I studied hard, therefore I passed.</i> → ✓ <i>I studied hard; therefore, I passed.</i> หรือ <i>I studied hard, so I passed.</i></p>
<h4>เทียบความหมายเดียวกัน 3 แบบ</h4>
<table class="tbl"><tr><th>ความหมาย</th><th>Conjunction</th><th>Connector</th><th>Preposition</th></tr>
<tr><td>ขัดแย้ง</td><td>but / although</td><td>however / nevertheless</td><td>despite / in spite of</td></tr>
<tr><td>เหตุผล</td><td>because / since</td><td>—</td><td>because of / due to / owing to</td></tr>
<tr><td>ผลลัพธ์</td><td>so</td><td>therefore / consequently / as a result</td><td>—</td></tr>
<tr><td>เพิ่มเติม</td><td>and</td><td>moreover / furthermore / in addition</td><td>in addition to / besides</td></tr></table>`,
      quiz: [
        ["Which sentence is correct?", ["I was tired; however, I finished my homework.", "I was tired, however I finished my homework.", "I was tired however, I finished my homework.", "However I was tired, I finished my homework."], "; however,"],
        ["She didn't study. ______, she failed the test.", ["As a result", "Although", "Despite", "Because"], "ผลลัพธ์ขึ้นประโยคใหม่ → As a result,"],
        ["The method is cheap. ______, it is very accurate.", ["Moreover", "Despite", "Although", "Because of"], "เพิ่มข้อดี → Moreover,"],
        ["Which sentence contains a comma splice?", ["It was late, therefore we went home.", "It was late, so we went home.", "It was late; therefore, we went home.", "Because it was late, we went home."], "therefore เชื่อมด้วย comma ไม่ได้"],
        ["The results, ______, were not significant.", ["however", "although", "but", "despite"], "connector วางกลางประโยค"],
        ["The plan is risky. ______, we will go ahead with it.", ["Nevertheless", "Although", "Despite", "Because"], "ขัดแย้ง ขึ้นประโยคใหม่ → Nevertheless,"]
      ] },
    { id: "prepositions", title: "Despite / In spite of / Because of / Due to", html: `
<p>เป็น <b>บุพบท</b> → ตามด้วย <b>คำนาม / V-ing / the fact that + clause</b> (ห้ามตามด้วยประโยคตรงๆ)</p>
<table class="tbl"><tr><th>คำ</th><th>✓ ถูก</th><th>✗ ผิด</th></tr>
<tr><td>despite</td><td><i>Despite <b>the rain</b>... / Despite <b>feeling</b> ill... / Despite <b>the fact that</b> it rained...</i></td><td><i>Despite <u>of</u> the rain / Despite it rained</i></td></tr>
<tr><td>in spite of</td><td><i>In spite of <b>the rain</b>...</i></td><td><i>In spite the rain</i></td></tr>
<tr><td>because of / owing to</td><td><i>because of <b>the traffic</b></i></td><td><i>because of it was busy</i></td></tr>
<tr><td>due to</td><td><i>The delay was due to <b>bad weather</b>.</i></td><td><i>due to it rained</i></td></tr></table>
<h4>แปลงประโยค (ข้อสอบชอบออก)</h4>
<p><i><b>Although</b> she was ill, she came.</i><br>= <i><b>Despite</b> being ill, she came.</i><br>= <i><b>Despite</b> her illness, she came.</i><br>= <i><b>In spite of the fact that</b> she was ill, she came.</i></p>
<p><i><b>Because</b> it rained heavily, ...</i> = <i><b>Because of</b> the heavy rain, ...</i> = <i><b>Due to</b> the heavy rain, ...</i></p>
<p class="note">💡 due to ในทางการเดิมใช้หลัง be (The delay <b>was due to</b>...) แต่ปัจจุบันใช้ต้นประโยคได้แพร่หลาย</p>`,
      quiz: [
        ["______ the heavy traffic, we arrived on time.", ["Despite", "Although", "Despite of", "However"], "ตามด้วยนาม → Despite (ไม่มี of)"],
        ["In spite ______ tired, she continued working.", ["of being", "being", "of she was", "she was"], "In spite of + V-ing"],
        ["The flight was delayed ______ fog.", ["due to", "because", "although", "despite"], "ตามด้วยนาม → due to"],
        ["Despite ______, he passed the exam.", ["the fact that he was ill", "he was ill", "of his illness", "he is ill"], "despite the fact that + clause"],
        ["Although it was expensive, they bought it. = ______ the high price, they bought it.", ["Despite", "Because of", "Although", "Due to"], "แปลง Although → Despite + noun"],
        ["She couldn't sleep ______ the noise.", ["because of", "because", "despite", "although"], "เหตุผล + นาม → because of"]
      ] }
  ]
});
