/* Grammar — in-depth subtopics (part 2: Conditionals, Relative Clauses, Reduced Relative Clauses, Reported Speech).
   Quiz format: [question, [CORRECT first, ...wrong], explanation] */
window.GRAMMAR_SUBS = Object.assign(window.GRAMMAR_SUBS || {}, {

  conditionals: [
    { id: "zero-first", title: "Zero & First Conditional", html: `
<h4>Zero Conditional — ความจริงเสมอ</h4>
<p><b>If/When + Present Simple, Present Simple</b></p>
<p><i>If you <b>heat</b> water to 100°C, it <b>boils</b>.</i> · <i>If people <b>don't sleep</b> enough, they <b>feel</b> tired.</i></p>
<p class="muted">if แทนด้วย when ได้โดยความหมายไม่เปลี่ยน</p>
<h4>First Conditional — เป็นไปได้จริงในอนาคต</h4>
<p><b>If + Present Simple, will/can/may/might/should + V1</b> (หรือคำสั่ง)</p>
<ul><li><i>If it <b>rains</b> tomorrow, we <b>will cancel</b> the trip.</i></li>
<li><i>If you <b>finish</b> early, you <b>can</b> go home.</i></li>
<li><i>If you <b>feel</b> dizzy, <b>sit</b> down.</i> (imperative)</li></ul>
<h4>Zero vs First</h4>
<p><i>If you <b>press</b> this button, the machine <b>stops</b>.</i> (เป็นอย่างนี้ทุกครั้ง) vs <i>If you <b>press</b> it now, the machine <b>will stop</b>.</i> (ครั้งนี้)</p>
<p class="note">💡 ห้ามใช้ will ใน if-clause: ✗ <i>If it will rain...</i> ; สลับประโยคได้ ถ้า if อยู่หลังไม่ต้องมี comma: <i>We'll cancel the trip if it rains.</i></p>`,
      quiz: [
        ["If you mix red and white, you ______ pink.", ["get", "will got", "would get", "got"], "ความจริงทั่วไป → Zero"],
        ["If she ______ hard, she will pass the exam.", ["studies", "will study", "studied", "would study"], "First: if + Present Simple"],
        ["If you see Mai, ______ her to call me.", ["tell", "you told", "would tell", "told"], "imperative ในประโยคหลักได้"],
        ["Plants die if they ______ water.", ["don't get", "won't get", "didn't get", "wouldn't get"], "ความจริง → Present Simple"],
        ["We ______ late if we don't leave now.", ["will be", "are", "would be", "were"], "First conditional"],
        ["Which sentence is correct?", ["If it rains, I'll stay at home.", "If it will rain, I'll stay at home.", "If it rains, I stayed at home.", "If it would rain, I'll stay at home."], "ห้าม will ใน if-clause"]
      ] },
    { id: "second", title: "Second Conditional — สมมติปัจจุบัน/อนาคต", html: `
<p><b>If + Past Simple, would/could/might + V1</b></p>
<p>ใช้สมมติสิ่งที่ <b>ไม่จริงตอนนี้</b> หรือ <b>ไม่น่าเกิด</b> ในอนาคต (แม้ใช้ past form แต่หมายถึงปัจจุบัน)</p>
<ul><li><i>If I <b>had</b> more time, I <b>would learn</b> Japanese.</i> (ความจริง: ไม่มีเวลา)</li>
<li><i>If I <b>won</b> the lottery, I <b>would travel</b> the world.</i> (ไม่น่าเกิด)</li>
<li><i>If I <b>were</b> you, I <b>would apply</b>.</i> — ให้คำแนะนำ</li></ul>
<h4>were vs was</h4>
<p>ภาษาทางการ/ข้อสอบ: <b>If I/he/she/it were</b> · ภาษาพูดใช้ was ได้ แต่ <b>If I were you</b> ใช้ were เสมอ</p>
<h4>First vs Second</h4>
<table class="tbl"><tr><td><i>If I <b>get</b> the scholarship, I'<b>ll study</b> in the UK.</i></td><td>มีโอกาสจริง</td></tr>
<tr><td><i>If I <b>got</b> the scholarship, I'<b>d study</b> in the UK.</i></td><td>มองว่าโอกาสน้อย/สมมติ</td></tr></table>`,
      quiz: [
        ["If I ______ you, I would see a doctor.", ["were", "am", "would be", "have been"], "If I were you"],
        ["If she had a car, she ______ drive to school.", ["would", "will", "has", "had"], "Second: would + V1"],
        ["If humans ______ breathe underwater, they could live in the sea.", ["could", "can", "will", "would can"], "สมมติ (ทำไม่ได้จริง) → could"],
        ["What ______ you do if you found a wallet in the street?", ["would", "will", "did", "do"], "Second conditional question"],
        ["I would buy a new laptop if I ______ enough money.", ["had", "have", "would have", "will have"], "if + Past Simple"],
        ["If he ______ more, he would feel healthier. (ตอนนี้เขาไม่ออกกำลังกาย)", ["exercised", "exercises", "will exercise", "had exercise"], "สมมติปัจจุบัน → Past Simple"]
      ] },
    { id: "third-mixed", title: "Third & Mixed Conditional", html: `
<h4>Third — สมมติย้อนอดีต (ไม่เกิดจริง)</h4>
<p><b>If + had + V3, would/could/might + have + V3</b></p>
<p><i>If I <b>had studied</b>, I <b>would have passed</b>.</i> (ความจริง: ไม่ได้อ่าน → สอบตก)</p>
<p><i>If the ambulance <b>had arrived</b> earlier, he <b>might have survived</b>.</i></p>
<h4>Mixed Conditional</h4>
<table class="tbl"><tr><th>แบบ</th><th>โครงสร้าง</th><th>ตัวอย่าง</th></tr>
<tr><td>อดีต → ผลปัจจุบัน</td><td>If + had V3, would + V1 (now)</td><td><i>If I <b>had taken</b> the medicine, I <b>would feel</b> better now.</i></td></tr>
<tr><td>สภาพปัจจุบัน → ผลอดีต</td><td>If + V2, would have + V3</td><td><i>If I <b>were</b> more careful, I <b>wouldn't have made</b> that mistake.</i> (ฉันเป็นคนไม่รอบคอบ)</td></tr></table>
<p class="note">💡 ดูคำบอกเวลา: yesterday/last ... → ฝั่งอดีต · now/today/still → ฝั่งปัจจุบัน</p>`,
      quiz: [
        ["If I had known about the test, I ______ harder.", ["would have studied", "would study", "will study", "had studied"], "Third: would have + V3"],
        ["If she ______ the bus, she wouldn't have been late.", ["hadn't missed", "didn't miss", "wouldn't miss", "hasn't missed"], "Third: if + had V3"],
        ["If I had gone to bed earlier, I ______ so tired now.", ["wouldn't be", "wouldn't have been", "won't be", "hadn't been"], "Mixed: อดีต → ปัจจุบัน (now)"],
        ["They ______ the match if their best player hadn't been injured.", ["might have won", "might win", "will win", "had won"], "Third: might have + V3"],
        ["If he were braver, he ______ the job offer last year.", ["would have accepted", "would accept", "accepted", "will accept"], "Mixed: สภาพปัจจุบัน → ผลอดีต"],
        ["If we had left earlier, we ______ in Chiang Mai by now.", ["would be", "would have been being", "will be", "had been"], "Mixed: by now → would + V1"]
      ] },
    { id: "alternatives", title: "Unless, Provided, As long as, In case", html: `
<table class="tbl"><tr><th>คำ</th><th>ความหมาย</th><th>ตัวอย่าง</th></tr>
<tr><td><b>unless</b></td><td>ถ้า...ไม่ (= if not)</td><td><i><b>Unless</b> you hurry, you'll miss the bus.</i> = If you don't hurry...</td></tr>
<tr><td><b>provided (that) / providing</b></td><td>โดยมีเงื่อนไขว่า</td><td><i>You can borrow it <b>provided that</b> you return it.</i></td></tr>
<tr><td><b>as long as / so long as</b></td><td>ตราบใดที่</td><td><i><b>As long as</b> you practise, you'll improve.</i></td></tr>
<tr><td><b>on condition that</b></td><td>ภายใต้เงื่อนไขว่า (ทางการ)</td><td><i>He was released <b>on condition that</b> he reports to the police every week.</i></td></tr>
<tr><td><b>in case</b></td><td>เผื่อว่า (ป้องกันไว้ก่อน)</td><td><i>Take an umbrella <b>in case</b> it rains.</i></td></tr>
<tr><td><b>otherwise</b></td><td>มิฉะนั้น (ต้นประโยคที่ 2)</td><td><i>Hurry up, <b>otherwise</b> we'll be late.</i></td></tr>
<tr><td><b>suppose / supposing / what if</b></td><td>สมมติว่า</td><td><i><b>Suppose</b> you won, what would you do?</i></td></tr></table>
<p class="note">💡 <b>in case ≠ if</b>: <i>I'll take an umbrella <b>in case</b> it rains.</i> (เอาไปแน่ๆ เผื่อไว้) vs <i>I'll take an umbrella <b>if</b> it rains.</i> (เอาไปเฉพาะถ้าฝนตก)<br>💡 หลัง unless ไม่ใช้ปฏิเสธซ้ำ: ✗ <i>Unless you don't hurry</i></p>`,
      quiz: [
        ["______ you study regularly, you won't improve.", ["Unless", "If", "In case", "Provided"], "ถ้าไม่ → Unless"],
        ["Take some water ______ you get thirsty.", ["in case", "unless", "otherwise", "provided"], "เผื่อไว้ → in case"],
        ["You can use my laptop ______ you are careful with it.", ["as long as", "unless", "in case", "otherwise"], "ตราบใดที่ → as long as"],
        ["Unless it ______, we'll have the party outside.", ["rains", "doesn't rain", "will rain", "won't rain"], "unless + บอกเล่า (ไม่ปฏิเสธซ้ำ)"],
        ["Wear a helmet, ______ you could be seriously injured.", ["otherwise", "unless", "in case", "provided"], "มิฉะนั้น → otherwise"],
        ["______ you lost your passport abroad, what would you do?", ["Suppose", "Unless", "In case of", "As long"], "สมมติว่า → Suppose"]
      ] },
    { id: "inversion-wish", title: "Wish / If only + Conditional Inversion", html: `
<h4>Wish / If only</h4>
<table class="tbl"><tr><th>เสียดาย/อยากให้</th><th>โครงสร้าง</th><th>ตัวอย่าง</th></tr>
<tr><td>ปัจจุบัน (ไม่จริงตอนนี้)</td><td>wish + V2 / were</td><td><i>I <b>wish</b> I <b>were</b> taller. · I wish I <b>had</b> more time.</i></td></tr>
<tr><td>อดีต (เสียดายสิ่งที่ผ่านไป)</td><td>wish + had V3</td><td><i>I <b>wish</b> I <b>had studied</b> harder.</i></td></tr>
<tr><td>อยากให้คนอื่นเปลี่ยนพฤติกรรม (รำคาญ)</td><td>wish + would V1</td><td><i>I <b>wish</b> you <b>would stop</b> talking.</i></td></tr>
<tr><td>ความสามารถ</td><td>wish + could V1</td><td><i>I <b>wish</b> I <b>could</b> speak French.</i></td></tr></table>
<p><b>If only</b> ใช้เหมือน wish แต่ความรู้สึกแรงกว่า: <i>If only I had listened!</i></p>
<p class="muted">ห้ามใช้ wish + would กับตัวเอง: ✗ <i>I wish I would...</i></p>
<h4>Conditional Inversion (ทางการ, ไม่มี if)</h4>
<table class="tbl"><tr><td>First</td><td><b>Should</b> you need help, call me. = If you need help...</td></tr>
<tr><td>Second</td><td><b>Were</b> I rich, I would travel. = If I were rich... · <b>Were</b> she <b>to</b> ask, I'd help.</td></tr>
<tr><td>Third</td><td><b>Had</b> I known, I would have come. = If I had known...</td></tr></table>
<p class="note">💡 ปฏิเสธ: <i><b>Had</b> I <b>not</b> seen it...</i> (✗ Hadn't I seen it)</p>`,
      quiz: [
        ["I wish I ______ more free time. (ตอนนี้ไม่มี)", ["had", "have", "would have", "had had"], "wish ปัจจุบัน → V2"],
        ["I wish I ______ to the doctor earlier. (เสียดายอดีต)", ["had gone", "went", "would go", "go"], "wish อดีต → had V3"],
        ["I wish my neighbours ______ so much noise.", ["wouldn't make", "don't make", "hadn't made", "won't make"], "รำคาญพฤติกรรมคนอื่น → would"],
        ["______ I known the answer, I would have told you.", ["Had", "If had", "Have", "Did"], "Inversion Third: Had I known"],
        ["______ you have any questions, please contact us.", ["Should", "Would", "Had", "Were"], "Inversion First: Should you..."],
        ["______ I in your position, I would accept the offer.", ["Were", "Was", "Had", "Should"], "Inversion Second: Were I..."]
      ] }
  ],

  relative: [
    { id: "who-which-that", title: "who / which / that", html: `
<table class="tbl"><tr><th>คำ</th><th>ใช้กับ</th><th>หน้าที่</th><th>ตัวอย่าง</th></tr>
<tr><td><b>who</b></td><td>คน</td><td>ประธาน (และกรรมในภาษาพูด)</td><td><i>The nurse <b>who</b> helped me was kind.</i></td></tr>
<tr><td><b>which</b></td><td>สิ่งของ/สัตว์/ความคิด</td><td>ประธาน/กรรม</td><td><i>The drug <b>which</b> they tested works.</i></td></tr>
<tr><td><b>that</b></td><td>คน/สิ่งของ</td><td>ประธาน/กรรม (เฉพาะ defining)</td><td><i>The book <b>that</b> I bought is useful.</i></td></tr></table>
<h4>วิธีคิด: รวมสองประโยค</h4>
<p><i>The man is a doctor. <u>He</u> lives next door.</i> → <i>The man <b>who</b> lives next door is a doctor.</i></p>
<p class="note">💡 relative pronoun แทนคำนามแล้ว <b>ห้ามมีสรรพนามซ้ำ</b>: ✗ <i>The book which I bought <u>it</u> is useful.</i></p>
<h4>ใช้ that ดีกว่า (หรือต้องใช้)</h4>
<p>หลัง <b>all, everything, nothing, something, anything, only, the first/last, ขั้นสุด</b>: <i>This is <b>the best</b> book <b>that</b> I've read. · <b>All</b> <b>that</b> glitters is not gold.</i></p>`,
      quiz: [
        ["The scientist ______ discovered insulin won a Nobel Prize.", ["who", "which", "whose", "where"], "คน + ประธาน → who"],
        ["The laptop ______ I bought last week has stopped working.", ["which", "who", "whose", "where"], "สิ่งของ → which"],
        ["Which sentence is correct?", ["The film that we watched was boring.", "The film that we watched it was boring.", "The film who we watched was boring.", "The film we watched it was boring."], "ห้ามมีสรรพนามซ้ำ"],
        ["It's the most interesting lecture ______ I've ever attended.", ["that", "what", "who", "whose"], "หลังขั้นสุด → that"],
        ["Is there anything ______ I can do to help?", ["that", "what", "which it", "who"], "หลัง anything → that"],
        ["Animals ______ live in the Arctic have thick fur.", ["that", "who", "where", "whose"], "สัตว์ → that/which"]
      ] },
    { id: "whom-whose", title: "whom / whose", html: `
<h4>whom — คนที่เป็นกรรม (ทางการ)</h4>
<p><i>The patient <b>whom</b> the doctor treated recovered quickly.</i> (the doctor treated <u>him</u> → whom)</p>
<p>ทดสอบ: ถ้าแทนด้วย <b>him/her/them</b> ได้ → whom ; ถ้าแทนด้วย <b>he/she/they</b> → who</p>
<p>หลังบุพบท <b>ต้องใช้ whom</b>: <i>the person <b>to whom</b> I spoke · the students, <b>most of whom</b> passed</i></p>
<h4>whose — แสดงความเป็นเจ้าของ (ของ...)</h4>
<p>ใช้กับทั้งคนและสิ่งของ ตามด้วย <b>คำนามเสมอ</b>:</p>
<ul><li><i>The girl <b>whose</b> <u>father</u> is a surgeon wants to study medicine.</i></li>
<li><i>The company <b>whose</b> <u>products</u> are popular...</i></li></ul>
<p class="note">💡 who's = who is/who has ≠ whose</p>
<h4>Quantifier + of whom / of which</h4>
<p><i>There were 50 students, <b>most of whom</b> passed.</i> · <i>He has three cars, <b>two of which</b> are electric.</i> (✗ two of them ในประโยคเดียวกัน)</p>`,
      quiz: [
        ["The boy ______ bike was stolen called the police.", ["whose", "who", "who's", "whom"], "bike ของเด็ก → whose + noun"],
        ["The woman to ______ I gave the letter was the manager.", ["whom", "who", "whose", "that"], "หลังบุพบท → whom"],
        ["I have many friends, ______ live abroad.", ["some of whom", "some of them who", "some of who", "some whom"], "quantifier + of whom"],
        ["This is the researcher ______ work changed the field.", ["whose", "who", "which", "whom"], "work ของนักวิจัย → whose"],
        ["The candidate ______ the committee chose has a lot of experience.", ["whom", "whose", "which", "where"], "committee chose him → whom (กรรม)"],
        ["She bought three books, ______ were about medicine.", ["two of which", "two of them which", "two of whom", "which two"], "สิ่งของ → of which"]
      ] },
    { id: "where-when-why", title: "where / when / why", html: `
<table class="tbl"><tr><th>คำ</th><th>แทน</th><th>ตัวอย่าง</th></tr>
<tr><td><b>where</b></td><td>in/at which (สถานที่)</td><td><i>This is the hospital <b>where</b> I was born.</i></td></tr>
<tr><td><b>when</b></td><td>on/in which (เวลา)</td><td><i>I remember the day <b>when</b> we met.</i></td></tr>
<tr><td><b>why</b></td><td>for which (หลัง the reason)</td><td><i>That's the reason <b>why</b> I left.</i></td></tr></table>
<h4>where vs which (กับดักที่ออกบ่อย!)</h4>
<p>ดูส่วนที่ตามหลัง:</p>
<ul><li>ถ้าประโยคหลัง <b>สมบูรณ์แล้ว</b> (มีประธาน+กริยา+กรรมครบ) → <b>where</b>: <i>the lab <b>where</b> <u>we do experiments</u></i></li>
<li>ถ้าประโยคหลัง <b>ขาดประธาน/กรรม</b> → <b>which/that</b>: <i>the lab <b>which</b> <u>we visited ___</u></i> · <i>the city <b>which</b> <u>___ is famous for temples</u></i></li></ul>
<p class="note">💡 where = in which ดังนั้น ✗ <i>the room where I studied <u>in</u></i></p>`,
      quiz: [
        ["This is the café ______ we first met.", ["where", "which", "when", "who"], "ประโยคหลังสมบูรณ์ + สถานที่"],
        ["This is the museum ______ we visited last year.", ["which", "where", "when", "whose"], "visited ขาดกรรม → which"],
        ["2020 was the year ______ the pandemic began.", ["when", "which", "where", "whose"], "เวลา + ประโยคสมบูรณ์"],
        ["Can you tell me the reason ______ you were late?", ["why", "which", "where", "whose"], "the reason why"],
        ["Bangkok is a city ______ attracts millions of tourists.", ["which", "where", "when", "who"], "attracts ขาดประธาน → which"],
        ["The town in ______ I grew up is very small.", ["which", "where", "that", "when"], "หลังบุพบท → which (in which = where)"]
      ] },
    { id: "defining", title: "Defining vs Non-defining", html: `
<table class="tbl"><tr><th></th><th>Defining</th><th>Non-defining</th></tr>
<tr><td>หน้าที่</td><td>บอกว่า "อันไหน/คนไหน" — ตัดออกแล้วความหมายไม่ครบ</td><td>ข้อมูลเสริม — ตัดออกได้</td></tr>
<tr><td>comma</td><td>ไม่มี</td><td>มี comma คั่นหน้า-หลัง</td></tr>
<tr><td>that</td><td>ใช้ได้</td><td><b>ห้ามใช้</b></td></tr>
<tr><td>ละ pronoun</td><td>ละได้ถ้าเป็นกรรม</td><td>ละไม่ได้</td></tr>
<tr><td>ใช้กับ</td><td>คำนามทั่วไป</td><td>ชื่อเฉพาะ / สิ่งที่มีหนึ่งเดียว / my mother</td></tr></table>
<h4>ความหมายต่างกัน!</h4>
<p><i>My sister <b>who lives in London</b> is a doctor.</i> → มีพี่น้องหลายคน คนที่อยู่ลอนดอนเป็นหมอ<br>
<i>My sister<b>, who lives in London,</b> is a doctor.</i> → มีพี่สาวคนเดียว (ข้อมูลเสริมว่าอยู่ลอนดอน)</p>
<p><i>The students <b>who passed</b> got a certificate.</i> (เฉพาะคนที่ผ่าน) vs <i>The students<b>, who passed,</b> got a certificate.</i> (ทุกคนผ่าน)</p>
<h4>which อ้างถึงทั้งประโยค</h4>
<p><i>He failed the test<b>, which</b> surprised everyone.</i> — ต้องมี comma และใช้ which เท่านั้น (✗ that, ✗ what)</p>`,
      quiz: [
        ["Chiang Mai, ______ is in the north, is popular with tourists.", ["which", "that", "where", "what"], "Non-defining → which (ห้าม that)"],
        ["Which sentence is punctuated correctly?", ["My mother, who is a nurse, works nights.", "My mother who is a nurse works nights.", "My mother, that is a nurse, works nights.", "My mother who is a nurse, works nights."], "แม่มีคนเดียว → non-defining มี comma"],
        ["He didn't call me back, ______ made me angry.", ["which", "that", "what", "who"], "อ้างทั้งประโยค → , which"],
        ["\"The students who studied hard passed.\" This means ______.", ["only some students passed", "all the students passed", "no students passed", "the students didn't study"], "defining = เฉพาะกลุ่มที่อ่าน"],
        ["Dr Ananda, ______ I met at the conference, gave a great talk.", ["whom", "that", "which", "Ø (ไม่ใส่)"], "Non-defining ละไม่ได้ และห้าม that"],
        ["The book ______ is on the desk is mine.", ["that", ", which", "what", "who"], "Defining → that/which ไม่มี comma"]
      ] },
    { id: "prep-omit", title: "Preposition + relative & การละ pronoun", html: `
<h4>ตำแหน่งบุพบท</h4>
<p><i>The person <b>to whom</b> I spoke...</i> (ทางการ) = <i>The person <b>who(m)</b> I spoke <b>to</b>...</i> (ทั่วไป) = <i>The person I spoke <b>to</b>...</i></p>
<p>บุพบทหน้า relative ใช้ได้กับ <b>whom / which</b> เท่านั้น (✗ to who, ✗ to that)</p>
<p><i>the topic <b>about which</b> we talked · the method <b>by which</b> data were collected · the extent <b>to which</b>...</i></p>
<h4>การละ relative pronoun</h4>
<p>ละได้เมื่อ (1) defining และ (2) pronoun เป็น <b>กรรม</b></p>
<table class="tbl"><tr><td>✓ ละได้</td><td><i>The book (which) <u>I</u> read was great.</i> — มีประธาน I ตามหลัง → pronoun เป็นกรรม</td></tr>
<tr><td>✗ ละไม่ได้</td><td><i>The man <b>who</b> <u>called</u> me...</i> — pronoun เป็นประธาน (ยกเว้นใช้ reduced clause)</td></tr></table>
<p class="note">💡 ทริก: relative pronoun ตามด้วย <b>ประธานใหม่</b> (I, she, the doctor) → ละได้ ; ตามด้วย <b>กริยา</b> → ละไม่ได้</p>`,
      quiz: [
        ["This is the problem ______ we need to focus.", ["on which", "which on", "on that", "on who"], "focus on → on which"],
        ["In which sentence can the relative pronoun be omitted?", ["The cake that she made was delicious.", "The man who called me was rude.", "The dog that bit him ran away.", "The car which crashed was red."], "that เป็นกรรม (she made it)"],
        ["The doctor ______ I was referred to is very experienced.", ["whom", "whose", "which", "where"], "เป็นกรรมของ referred to → whom (หรือละไปเลยก็ได้)"],
        ["Which is the most formal?", ["The man to whom I spoke was helpful.", "The man who I spoke to was helpful.", "The man I spoke to was helpful.", "The man that I spoke was helpful."], "บุพบท + whom = ทางการที่สุด"],
        ["The extent ______ the drug works is still unknown.", ["to which", "which", "to that", "where"], "the extent to which"],
        ["Which sentence is WRONG?", ["The man called me was rude.", "The film we saw was good.", "The person I met was kind.", "The book you lent me is great."], "who เป็นประธาน ละไม่ได้"]
      ] }
  ],

  "reduced-relative": [
    { id: "ing", title: "Active → V-ing", html: `
<p>ใช้เมื่อคำนามเป็น <b>ผู้กระทำ</b> (active) — ตัด who/which/that (+ be) แล้วใช้ <b>V-ing</b></p>
<table class="tbl"><tr><th>เต็ม</th><th>ลดรูป</th></tr>
<tr><td>The girl <u>who is talking</u> to the teacher...</td><td>The girl <b>talking</b> to the teacher...</td></tr>
<tr><td>People <u>who live</u> near the factory...</td><td>People <b>living</b> near the factory...</td></tr>
<tr><td>A study <u>which involves</u> 500 patients...</td><td>A study <b>involving</b> 500 patients...</td></tr>
<tr><td>Students <u>who want</u> to join...</td><td>Students <b>wanting</b> to join...</td></tr></table>
<p>ใช้ได้ทั้งความหมาย continuous, นิสัย/สภาพ, ความจริงทั่วไป</p>
<p class="note">⚠️ ไม่ใช้กับ <b>การกระทำครั้งเดียวที่จบในอดีต</b>: <i>The man who <u>stole</u> my bag...</i> → ✗ <i>The man stealing my bag</i> (ฟังเหมือนกำลังขโมย) ; และไม่ใช้กับ <b>การกระทำที่เกิดก่อนกริยาหลัก</b></p>`,
      quiz: [
        ["The man ______ next to me on the bus was a doctor.", ["sitting", "sat", "who sitting", "is sitting"], "= who was sitting → sitting"],
        ["Anyone ______ to apply should fill in this form.", ["wishing", "wished", "wishes", "to wishing"], "= who wishes → wishing"],
        ["A study ______ 2,000 teenagers found a link between sleep and grades.", ["involving", "involved", "involves", "was involving"], "= which involved (study เป็นผู้ involve)"],
        ["The road ______ to the hospital is closed.", ["leading", "led", "leads", "is leading"], "= which leads → leading"],
        ["Children ______ in cities often have less contact with nature.", ["growing up", "grown up", "grow up", "are growing up"], "= who grow up → growing up"],
        ["Which is NOT a correct reduction?", ["The student failing the test yesterday cried.", "The students studying in the library are quiet.", "Patients taking this drug should avoid alcohol.", "The bridge connecting the two towns is old."], "เหตุการณ์ครั้งเดียวจบในอดีต ไม่ควรลดเป็น V-ing"]
      ] },
    { id: "v3", title: "Passive → V3", html: `
<p>ใช้เมื่อคำนามเป็น <b>ผู้ถูกกระทำ</b> (passive) — ตัด who/which/that + be แล้วเหลือ <b>V3</b></p>
<table class="tbl"><tr><th>เต็ม</th><th>ลดรูป</th></tr>
<tr><td>The car <u>which was stolen</u> last night...</td><td>The car <b>stolen</b> last night...</td></tr>
<tr><td>Data <u>that were collected</u> from 20 hospitals...</td><td>Data <b>collected</b> from 20 hospitals...</td></tr>
<tr><td>The questions <u>which are being discussed</u>...</td><td>The questions <b>being discussed</b>... (กำลังถูก)</td></tr></table>
<p>ต่างจาก V-ing: ใช้ V3 ได้กับเหตุการณ์ครั้งเดียวในอดีต: <i>The man <b>arrested</b> yesterday...</i> ✓</p>
<h4>🔎 จุดหลอกในข้อสอบ Reading</h4>
<p><i>The patients <b>treated</b> with the new drug <u>recovered</u> faster.</i> — treated ไม่ใช่กริยาแท้! กริยาแท้คือ recovered → อ่านว่า "ผู้ป่วยที่ได้รับการรักษาด้วยยาใหม่ หายเร็วกว่า"</p>
<h4>V-ing หรือ V3? ถามว่า "คำนามทำเอง หรือ ถูกทำ"</h4>
<p><i>a <b>boring</b> lecture</i> (การบรรยายทำให้เบื่อ) · <i>a letter <b>written</b> in English</i> (จดหมายถูกเขียน) · <i>a woman <b>writing</b> a letter</i> (ผู้หญิงเขียน)</p>`,
      quiz: [
        ["The cars ______ in this factory are sold worldwide.", ["made", "making", "make", "are made"], "รถถูกผลิต → V3 (กริยาแท้ = are sold)"],
        ["Most of the people ______ to the party didn't come.", ["invited", "inviting", "invite", "were invited"], "คนถูกเชิญ → invited"],
        ["The issue ______ at the moment is very important.", ["being discussed", "discussing", "discussed now is", "discusses"], "กำลังถูกพูดถึง → being + V3"],
        ["Samples ______ at room temperature may be damaged.", ["stored", "storing", "store", "are stored"], "ตัวอย่างถูกเก็บ → stored"],
        ["The woman ______ the report is my supervisor.", ["writing", "written", "writes", "was written"], "ผู้หญิงเป็นผู้เขียน → writing"],
        ["The rules ______ last year are now out of date.", ["introduced", "introducing", "introduce", "were introduced"], "กฎถูกนำมาใช้ → introduced"]
      ] },
    { id: "to-v", title: "→ to + V (the first / the only / ขั้นสุด)", html: `
<p>หลัง <b>the first, the second, the last, the only, the next</b> และ <b>ขั้นสุด (the best, the youngest)</b> ลดรูปเป็น <b>to + V1</b></p>
<table class="tbl"><tr><td>She was the first woman <u>who won</u> the prize.</td><td>→ She was the first woman <b>to win</b> the prize.</td></tr>
<tr><td>He is the only student <u>who has passed</u> all tests.</td><td>→ He is the only student <b>to have passed</b> all tests.</td></tr>
<tr><td>She was the youngest player <u>who was selected</u>.</td><td>→ She was the youngest player <b>to be selected</b>. (passive)</td></tr></table>
<h4>to V แสดงจุดประสงค์/สิ่งที่ต้องทำ</h4>
<p><i>I have a lot of work <b>to do</b>.</i> (= that I must do) · <i>There's nothing <b>to eat</b>.</i> · <i>the best way <b>to learn</b> vocabulary</i></p>`,
      quiz: [
        ["Yuri Gagarin was the first person ______ into space.", ["to travel", "travelling", "travelled", "travels"], "the first → to V"],
        ["She was the only candidate ______ for the scholarship.", ["to be chosen", "choosing", "to choose", "chose"], "the only + passive → to be V3"],
        ["I have three essays ______ before Friday.", ["to write", "writing", "written", "wrote"], "สิ่งที่ต้องทำ → to V"],
        ["He was the last student ______ the room.", ["to leave", "leaving", "left", "leaves"], "the last → to V"],
        ["What's the best way ______ for an exam?", ["to prepare", "preparing for", "prepared", "prepares"], "the best way to V"],
        ["She became the youngest person ______ the award.", ["to receive", "receiving", "received", "receives"], "ขั้นสุด → to V"]
      ] },
    { id: "adj-appositive", title: "Adjective phrase, Prep phrase, Appositive + ข้อจำกัด", html: `
<h4>ตัด who/which + be หน้า adjective / prepositional phrase</h4>
<ul><li><i>Students <u>who are</u> <b>interested in</b> medicine should attend. → Students <b>interested in</b> medicine...</i></li>
<li><i>Foods <u>which are</u> <b>rich in</b> fibre... → Foods <b>rich in</b> fibre...</i></li>
<li><i>The book <u>that is</u> <b>on the desk</b>... → The book <b>on the desk</b>...</i></li></ul>
<h4>Appositive (นามวลีขยายนาม)</h4>
<p><i>Dr Lee<u>, who is</u> a famous surgeon<u>,</u>... → Dr Lee<b>, a famous surgeon,</b> ...</i><br>
<i>Insulin<b>, a hormone produced by the pancreas,</b> controls blood sugar.</i></p>
<h4>⚠️ ลดรูปไม่ได้เมื่อ</h4>
<ul><li>relative pronoun เป็น <b>กรรม</b> (ใช้วิธีละเฉยๆ แทน): <i>The film (that) I watched</i> ✗ <i>The film watching</i></li>
<li>มี <b>whose</b> หรือ <b>บุพบท + which/whom</b></li>
<li>มี modal ที่ความหมายสำคัญ: <i>Students <u>who can</u> speak Thai...</i> (ตัด can แล้วความหมายเปลี่ยน)</li></ul>`,
      quiz: [
        ["Foods ______ in sugar can damage your teeth.", ["high", "highly", "which high", "are high"], "= which are high in sugar"],
        ["Marie Curie, ______, won two Nobel Prizes.", ["a Polish-born scientist", "who a scientist", "was a scientist", "being scientist was"], "appositive"],
        ["Anyone ______ about the exam should talk to the teacher.", ["worried", "worry", "is worried", "who worried"], "= who is worried about"],
        ["Which sentence CANNOT be reduced?", ["The man whose car was stolen called the police.", "The girl who is standing there is my sister.", "The letter which was sent yesterday arrived.", "Students who are interested in art can join."], "มี whose → ลดรูปไม่ได้"],
        ["The keys ______ the table are mine.", ["on", "are on", "which on", "being"], "= which are on the table"],
        ["Bangkok, ______ of Thailand, is very crowded.", ["the capital", "is the capital", "which capital", "capital is"], "appositive"]
      ] }
  ],

  reported: [
    { id: "statements", title: "Reported Statements & Backshift", html: `
<p>เมื่อกริยานำเป็นอดีต (<b>said, told, explained</b>) ให้ถอย tense ไปหนึ่งขั้น</p>
<table class="tbl"><tr><th>Direct</th><th>Reported</th><th>ตัวอย่าง</th></tr>
<tr><td>Present Simple</td><td>Past Simple</td><td>"I <b>like</b> it." → She said she <b>liked</b> it.</td></tr>
<tr><td>Present Continuous</td><td>Past Continuous</td><td>"I'<b>m working</b>." → He said he <b>was working</b>.</td></tr>
<tr><td>Present Perfect</td><td>Past Perfect</td><td>"I'<b>ve finished</b>." → She said she <b>had finished</b>.</td></tr>
<tr><td>Past Simple</td><td>Past Perfect (หรือคงเดิม)</td><td>"I <b>saw</b> him." → He said he <b>had seen</b> him.</td></tr>
<tr><td>will / can / may</td><td>would / could / might</td><td>"I'<b>ll</b> help." → She said she <b>would</b> help.</td></tr>
<tr><td>must</td><td>had to (หรือ must)</td><td>"You <b>must</b> rest." → He said I <b>had to</b> rest.</td></tr>
<tr><td>would, could, should, might, ought to, Past Perfect</td><td>ไม่เปลี่ยน</td><td>"You <b>should</b> go." → She said I <b>should</b> go.</td></tr></table>
<h4>say vs tell</h4>
<p><b>say</b> (something) (to someone): <i>She <b>said</b> (to me) that...</i> · <b>tell</b> + someone: <i>She <b>told me</b> that...</i> (✗ said me, ✗ told that)</p>
<h4>สรรพนามเปลี่ยนตามผู้พูด</h4>
<p>"<b>I</b> love <b>my</b> job," <b>he</b> said. → He said (that) <b>he</b> loved <b>his</b> job.</p>`,
      quiz: [
        ["\"I'm studying for my exam,\" she said. → She said she ______ for her exam.", ["was studying", "is studying", "studied", "has been studying"], "Present Continuous → Past Continuous"],
        ["\"I have lost my key,\" he said. → He said he ______ his key.", ["had lost", "has lost", "lost", "was losing"], "Present Perfect → Past Perfect"],
        ["\"I can swim,\" she said. → She said she ______ swim.", ["could", "can", "would", "might"], "can → could"],
        ["She ______ me that she was tired.", ["told", "said", "spoke", "talked"], "tell + คน"],
        ["\"You should rest,\" the doctor said. → The doctor said I ______ rest.", ["should", "shall", "should have", "must have"], "should ไม่เปลี่ยน"],
        ["\"I will call you,\" he said to me. → He ______ he would call me.", ["told me", "said me", "told", "said to"], "told + me (ไม่มี to) / said to me"]
      ] },
    { id: "time-place", title: "เปลี่ยนคำบอกเวลา/สถานที่ & กรณีไม่ต้องถอย tense", html: `
<table class="tbl"><tr><th>Direct</th><th>Reported</th></tr>
<tr><td>now</td><td>then / at that time</td></tr>
<tr><td>today / tonight</td><td>that day / that night</td></tr>
<tr><td>yesterday</td><td>the day before / the previous day</td></tr>
<tr><td>tomorrow</td><td>the next day / the following day</td></tr>
<tr><td>last week</td><td>the week before / the previous week</td></tr>
<tr><td>next month</td><td>the following month / the month after</td></tr>
<tr><td>ago</td><td>before / earlier</td></tr>
<tr><td>here / this / these</td><td>there / that / those</td></tr></table>
<h4>ไม่ต้องถอย tense เมื่อ</h4>
<ul><li>กริยานำเป็น <b>ปัจจุบัน</b>: <i>She <b>says</b> she <b>is</b> tired.</i></li>
<li>ข้อความ <b>ยังจริงอยู่</b> / ความจริงทั่วไป: <i>The teacher said the Earth <b>goes</b> around the Sun.</i> (ถอยเป็น went ก็ไม่ผิด แต่ไม่จำเป็น)</li>
<li>รายงานทันทีหลังได้ยิน และสถานการณ์ยังเหมือนเดิม: <i>He said he <b>is</b> coming. (เขายังกำลังจะมา)</i></li></ul>`,
      quiz: [
        ["\"I saw her yesterday,\" he said. → He said he had seen her ______.", ["the day before", "yesterday before", "the next day", "tomorrow"], "yesterday → the day before"],
        ["\"I'll finish it tomorrow,\" she said. → She said she would finish it ______.", ["the following day", "the day before", "yesterday", "that tomorrow"], "tomorrow → the following/next day"],
        ["\"I live here,\" he said. → He said he lived ______.", ["there", "here", "this", "where"], "here → there"],
        ["The teacher told us that water ______ at 0°C.", ["freezes", "had frozen", "will freeze", "is freezing"], "ความจริงทั่วไป ไม่จำเป็นต้องถอย"],
        ["My mum says she ______ busy right now.", ["is", "was", "had been", "were"], "กริยานำเป็นปัจจุบัน → ไม่ถอย"],
        ["\"I bought this car two years ago,\" he said. → He said he had bought that car two years ______.", ["before", "ago", "later", "after"], "ago → before"]
      ] },
    { id: "questions", title: "Reported Questions", html: `
<h4>Wh- questions</h4>
<p>ใช้ <b>คำถามเดิม + ลำดับประโยคบอกเล่า (ประธาน + กริยา)</b> ตัด do/does/did และไม่มีเครื่องหมาย ?</p>
<p>"Where <b>do you live</b>?" → She asked me where <b>I lived</b>. (✗ where did I live)<br>
"What <b>are you doing</b>?" → He asked what <b>I was doing</b>.</p>
<h4>Yes/No questions</h4>
<p>ใช้ <b>if / whether</b>: "<b>Are</b> you ready?" → She asked <b>if/whether</b> I <b>was</b> ready.</p>
<h4>Indirect (polite) questions — ใช้ในชีวิตจริงบ่อยมาก</h4>
<p><i>Could you tell me <b>where the pharmacy is</b>?</i> (✗ where is the pharmacy)<br>
<i>Do you know <b>what time the clinic opens</b>?</i> · <i>I wonder <b>whether</b> he will come.</i></p>
<p class="note">💡 ถ้าคำถามมี who/what เป็นประธานอยู่แล้ว ลำดับคงเดิม: "Who <b>called</b>?" → She asked who <b>had called</b>.</p>`,
      quiz: [
        ["\"Where is the station?\" → He asked me where ______.", ["the station was", "was the station", "is the station", "the station is it"], "ลำดับบอกเล่า + ถอย tense"],
        ["\"Do you like coffee?\" → She asked ______ I liked coffee.", ["if", "that", "do", "what"], "Yes/No → if/whether"],
        ["Could you tell me what time ______?", ["the library closes", "does the library close", "closes the library", "the library does close"], "indirect question → ลำดับบอกเล่า"],
        ["\"Why did you leave early?\" → She asked me why ______ early.", ["I had left", "did I leave", "I did leave", "had I left"], "ตัด did + Past → Past Perfect"],
        ["\"Have you finished?\" → He asked whether I ______.", ["had finished", "have finished", "finished it?", "did finish"], "Present Perfect → Past Perfect"],
        ["\"Who broke the window?\" → The teacher asked who ______ the window.", ["had broken", "did break", "had he broken", "broken"], "who เป็นประธาน → ลำดับคงเดิม"]
      ] },
    { id: "verbs", title: "Commands, Requests & Reporting Verbs", html: `
<h4>คำสั่ง/ขอร้อง</h4>
<p><b>tell / ask / order / advise / remind / warn + object + (not) to V1</b></p>
<p>"Sit down." → She <b>told me to sit</b> down. · "Please help me." → He <b>asked me to help</b> him. · "Don't be late." → She <b>told us not to be</b> late.</p>
<h4>Reporting verbs — โครงสร้างต่างกัน (สำคัญมากในข้อสอบ!)</h4>
<table class="tbl"><tr><th>โครงสร้าง</th><th>กริยา</th><th>ตัวอย่าง</th></tr>
<tr><td>verb + to V</td><td>agree, offer, promise, refuse, threaten, decide</td><td>He <b>promised to call</b>.</td></tr>
<tr><td>verb + object + to V</td><td>advise, ask, encourage, invite, remind, tell, warn, persuade</td><td>She <b>advised me to rest</b>.</td></tr>
<tr><td>verb + V-ing</td><td>admit, deny, suggest, recommend, mention</td><td>He <b>denied taking</b> the money.</td></tr>
<tr><td>verb + prep + V-ing</td><td>apologise for, insist on, accuse sb of, blame sb for, congratulate sb on</td><td>She <b>apologised for being</b> late.</td></tr>
<tr><td>verb + that-clause</td><td>explain, admit, suggest, insist, claim</td><td>He <b>explained that</b> the bus was late.</td></tr></table>
<p class="note">💡 <b>suggest</b> ห้ามตามด้วย object + to V: ✗ <i>She suggested me to go.</i> → ✓ <i>She suggested <b>going</b>. / She suggested <b>that I (should) go</b>.</i></p>`,
      quiz: [
        ["\"Don't touch it!\" → She told me ______ it.", ["not to touch", "don't touch", "to not touching", "not touch"], "told + O + not to V"],
        ["He denied ______ the window.", ["breaking", "to break", "break", "that break"], "deny + V-ing"],
        ["She suggested ______ to the museum.", ["going", "me to go", "to go", "go"], "suggest + V-ing"],
        ["The doctor advised him ______ smoking.", ["to give up", "giving up", "give up", "that give up"], "advise + O + to V"],
        ["He apologised ______ late.", ["for being", "to be", "being", "of being"], "apologise for + V-ing"],
        ["\"I'll help you with your homework,\" said my brother. → My brother ______ to help me.", ["offered", "suggested", "denied", "admitted"], "offer + to V (เสนอตัว)"]
      ] }
  ]
});
