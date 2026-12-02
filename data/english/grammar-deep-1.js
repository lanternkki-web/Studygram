/* Grammar — in-depth subtopics (part 1: Parts of Speech, Tenses, Subject–Verb Agreement, Passive).
   Quiz format: [question, [CORRECT answer first, ...wrong answers], explanation]
   Options are shuffled when shown, so the correct answer is always written first here. */
window.GRAMMAR_SUBS = Object.assign(window.GRAMMAR_SUBS || {}, {

  pos: [
    { id: "overview", title: "ภาพรวม 8 ชนิดคำ + วิธีดูว่าเป็นคำชนิดไหน", html: (window.GRAMMAR || []).find(g => g.id === "pos").html,
      quiz: [
        ["In \"The nurse spoke [gently]\", the word in [brackets] is a(n) ______.", ["adverb", "adjective", "noun", "verb"], "ขยายกริยา spoke → adverb"],
        ["In \"Her [kindness] surprised everyone\", the word in [brackets] is a(n) ______.", ["noun", "adjective", "adverb", "verb"], "-ness = noun suffix และเป็นประธาน"],
        ["Which word is a VERB?", ["strengthen", "strength", "strong", "strongly"], "-en = verb suffix"],
        ["Which suffix usually makes an ADJECTIVE?", ["-ous", "-ment", "-ly", "-ise"], "-ous → dangerous, famous"],
        ["In \"She felt [nervous]\", why is 'nervous' correct (not 'nervously')?", ["feel is a linking verb, so it takes an adjective", "nervous is an adverb", "feel always takes a noun", "it comes at the end of the sentence"], "linking verb + adjective"],
        ["In \"I'll [present] my project tomorrow\", 'present' is a(n) ______.", ["verb", "noun", "adjective", "adverb"], "หลัง will → กริยา (pre-SENT)"]
      ] },
    { id: "nouns", title: "Nouns: นับได้ / นับไม่ได้ / พหูพจน์", html: `
<h4>1) Countable vs Uncountable</h4>
<table class="tbl"><tr><th></th><th>Countable (นับได้)</th><th>Uncountable (นับไม่ได้)</th></tr>
<tr><td>รูปพหูพจน์</td><td>มี: a cell → cells</td><td>ไม่มี (ห้ามเติม s)</td></tr>
<tr><td>a / an</td><td>ใช้ได้กับเอกพจน์</td><td>ใช้ไม่ได้ ✗ <i>an advice</i></td></tr>
<tr><td>ปริมาณ</td><td>many, few, a few, a number of</td><td>much, little, a little, an amount of</td></tr>
<tr><td>ใช้ได้ทั้งคู่</td><td colspan="2">some, any, a lot of, lots of, plenty of, no</td></tr></table>
<p><b>Uncountable ที่คนไทยพลาดบ่อย:</b> advice, information, evidence, equipment, research, knowledge, homework, furniture, luggage/baggage, news, progress, traffic, feedback, software</p>
<p>นับเป็นหน่วยด้วย <b>a piece of / an item of</b>: <i>a piece of advice, two pieces of evidence, an item of equipment</i></p>
<p class="note">💡 บางคำเป็นได้ทั้งสองแบบแต่ความหมายเปลี่ยน: <i>paper</i> (กระดาษ, U) / <i>a paper</i> (งานวิจัย/ข้อสอบ, C) ; <i>experience</i> (ประสบการณ์สะสม, U) / <i>an experience</i> (เหตุการณ์หนึ่งครั้ง, C) ; <i>time</i> (เวลา, U) / <i>three times</i> (ครั้ง, C)</p>
<h4>2) พหูพจน์ผิดปกติ (ออกสอบ + ใช้ในงานวิทย์)</h4>
<table class="tbl"><tr><th>เอกพจน์</th><th>พหูพจน์</th></tr>
<tr><td>child, person, tooth, foot, mouse</td><td>children, people, teeth, feet, mice</td></tr>
<tr><td>analysis, hypothesis, diagnosis, crisis, thesis</td><td>analyses, hypotheses, diagnoses, crises, theses (-is → -es)</td></tr>
<tr><td>phenomenon, criterion</td><td>phenomena, criteria (-on → -a)</td></tr>
<tr><td>bacterium, medium, datum</td><td>bacteria, media, data (-um → -a)</td></tr>
<tr><td>nucleus, stimulus, fungus</td><td>nuclei, stimuli, fungi (-us → -i)</td></tr>
<tr><td>sheep, fish, species, series</td><td>รูปเดิม</td></tr></table>
<p class="note">💡 <b>data</b>: ในงานวิชาการแบบดั้งเดิมใช้เป็นพหูพจน์ (<i>the data are</i>) แต่ปัจจุบันใช้เป็นนามนับไม่ได้ (<i>the data is</i>) ได้แพร่หลาย — ทั้งคู่ยอมรับ ; <b>bacteria</b> เป็นพหูพจน์เสมอ (<i>bacteria are</i>)</p>
<h4>3) Compound nouns & noun + noun</h4>
<p>คำนามตัวหน้าทำหน้าที่ขยาย และ <b>ปกติไม่เติม s</b>: <i>a <b>blood</b> test, a <b>heart</b> attack, a <b>ten-year</b> study</i> (✗ a ten-years study), <i>a <b>three-day</b> camp</i></p>`,
      quiz: [
        ["She gave me some useful ______.", ["advice", "advices", "an advice", "many advices"], "advice นับไม่ได้ ไม่เติม s และไม่ใช้ an"],
        ["There isn't ______ evidence to support this claim.", ["much", "many", "a few", "several"], "evidence นับไม่ได้ → much"],
        ["The plural of 'hypothesis' is ______.", ["hypotheses", "hypothesises", "hypothesis", "hypothesa"], "-is → -es"],
        ["These ______ cause food poisoning.", ["bacteria", "bacterium", "bacterias", "bacteriums"], "These + พหูพจน์ → bacteria (เอกพจน์ = bacterium)"],
        ["We are planning a ______ trip to Chiang Rai.", ["five-day", "five-days", "five days'", "fives-day"], "คำนามขยายมีขีด ไม่เติม s"],
        ["How many ______ did the new rule affect?", ["people", "peoples", "person", "persons'"], "พหูพจน์ของ person ในความหมายทั่วไป = people"]
      ] },
    { id: "pronouns", title: "Pronouns: สรรพนามทุกแบบ", html: `
<table class="tbl"><tr><th>Subject</th><th>Object</th><th>Possessive adj.</th><th>Possessive pron.</th><th>Reflexive</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr>
<tr><td>you</td><td>you</td><td>your</td><td>yours</td><td>yourself / yourselves</td></tr>
<tr><td>he / she / it</td><td>him / her / it</td><td>his / her / its</td><td>his / hers / —</td><td>himself / herself / itself</td></tr>
<tr><td>we</td><td>us</td><td>our</td><td>ours</td><td>ourselves</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td><td>themselves</td></tr></table>
<ul>
<li><b>Possessive adjective</b> ต้องมีนามตาม: <i>This is <b>my</b> book.</i> / <b>Possessive pronoun</b> ใช้แทนทั้งก้อน: <i>This book is <b>mine</b>.</i></li>
<li><b>its</b> (ของมัน) ≠ <b>it's</b> (= it is / it has) — <i>The cell divides when <b>its</b> DNA is copied.</i></li>
<li><b>Reflexive</b>: ประธานและกรรมเป็นคนเดียวกัน — <i>She taught <b>herself</b> French.</i> ; ใช้เน้นได้ — <i>I did it <b>myself</b>.</i> ; <b>by oneself</b> = คนเดียว</li>
<li>หลังบุพบทใช้ object form: <i>between you and <b>me</b></i> (✗ between you and I)</li>
<li><b>each other</b> = ซึ่งกันและกัน (ต่างจาก themselves): <i>They blamed <b>each other</b>.</i> (ต่างฝ่ายต่างโทษอีกฝ่าย) vs <i>They blamed <b>themselves</b>.</i> (โทษตัวเอง)</li>
<li><b>they/their</b> ใช้แทนคนเดียวที่ไม่ระบุเพศได้ (singular they): <i>If a student is late, <b>they</b> should tell the teacher.</i></li>
</ul>`,
      quiz: [
        ["The company changed ______ logo last year.", ["its", "it's", "it", "their's"], "ของมัน → its (it's = it is)"],
        ["This isn't your pen. It's ______.", ["mine", "my", "me", "myself"], "ใช้แทน my pen → mine"],
        ["Please keep this secret between you and ______.", ["me", "I", "myself", "mine"], "หลังบุพบท between → object form"],
        ["Be careful with the knife! You might cut ______.", ["yourself", "you", "yours", "your"], "ประธานกับกรรมคนเดียวกัน → reflexive"],
        ["The two scientists have never met ______.", ["each other", "themselves", "them", "theirs"], "พบกันและกัน → each other"],
        ["Our results were different from ______.", ["theirs", "their", "them", "they"], "= their results → theirs"]
      ] },
    { id: "verbs", title: "Verbs: ชนิดของกริยาและรูปกริยา", html: `
<h4>1) Main verb vs Auxiliary verb</h4>
<table class="tbl"><tr><th>ชนิด</th><th>คำ</th><th>ตัวอย่าง</th></tr>
<tr><td><b>Main verb</b> (กริยาแท้)</td><td>run, study, analyse...</td><td><i>She <b>studies</b> biology.</i></td></tr>
<tr><td><b>Primary auxiliary</b> (กริยาช่วยหลัก)</td><td>be, do, have</td><td><i>She <b>is</b> studying. · <b>Do</b> you agree? · I <b>have</b> finished.</i></td></tr>
<tr><td><b>Modal auxiliary</b></td><td>can, could, will, would, shall, should, may, might, must</td><td><i>You <b>should</b> rest.</i> (ตามด้วย V1 เสมอ)</td></tr></table>
<p class="muted">be / do / have เป็นได้ทั้งกริยาช่วยและกริยาแท้: <i>I <b>have</b> a cat.</i> (แท้) · <i>I <b>have</b> eaten.</i> (ช่วย)</p>
<h4>2) Transitive vs Intransitive</h4>
<table class="tbl"><tr><th>Transitive (ต้องมีกรรม)</th><th>Intransitive (ไม่มีกรรม)</th></tr>
<tr><td><i>She <b>raised</b> her hand.</i> · discuss, describe, reach, enter, affect</td><td><i>Prices <b>rose</b>.</i> · arrive, happen, occur, die, sleep, exist, fall, rise</td></tr></table>
<p class="note">💡 คู่ที่สับสนบ่อย: <b>raise</b> (ยกบางอย่าง, มีกรรม) / <b>rise</b> (ขึ้นเอง) · <b>lay</b> (วางบางอย่าง) / <b>lie</b> (นอน) · <b>affect</b> (v. ส่งผลต่อ) / <b>effect</b> (n. ผลกระทบ)<br>💡 Intransitive ทำ passive ไม่ได้: ✗ <i>It was happened.</i></p>
<h4>3) Linking verbs</h4>
<p>เชื่อมประธานกับคำที่บอกสภาพ (ตามด้วย <b>adjective</b> ไม่ใช่ adverb): <b>be, become, get, seem, appear, look, feel, sound, smell, taste, remain, stay, grow, turn</b></p>
<p><i>The patient <b>remained stable</b>.</i> · <i>The leaves <b>turned yellow</b>.</i></p>
<h4>4) รูปกริยา 5 แบบ</h4>
<table class="tbl"><tr><th>V1 (base)</th><th>V-s</th><th>V2 (past)</th><th>V3 (past participle)</th><th>V-ing</th></tr>
<tr><td>write</td><td>writes</td><td>wrote</td><td>written</td><td>writing</td></tr>
<tr><td>study</td><td>studies</td><td>studied</td><td>studied</td><td>studying</td></tr>
<tr><td>stop</td><td>stops</td><td>stopped</td><td>stopped</td><td>stopping</td></tr></table>
<p><b>ใช้ V1</b> หลัง modal / to / do-does-did · <b>V3</b> ใน perfect และ passive · <b>V-ing</b> ใน continuous และหลังบุพบท</p>`,
      quiz: [
        ["Prices have ______ sharply this year.", ["risen", "raised", "rose", "rised"], "rise (ไม่มีกรรม) → risen"],
        ["The teacher ______ the issue of cheating in class.", ["raised", "rose", "risen", "rise"], "มีกรรม (the issue) → raise–raised"],
        ["Lack of sleep can ______ your memory.", ["affect", "effect", "affection", "effective"], "affect = ส่งผลต่อ (กริยา)"],
        ["Which sentence is correct?", ["The accident occurred at 10 p.m.", "The accident was occurred at 10 p.m.", "The accident occurred the car.", "The accident was occur at 10 p.m."], "occur ไม่มีกรรม ไม่ทำ passive"],
        ["The soup smells ______.", ["delicious", "deliciously", "delicacy", "deliciousness"], "smell เป็น linking verb → adjective"],
        ["In \"I [have] finished my essay\", 'have' is a(n) ______.", ["auxiliary verb", "main verb", "modal verb", "linking verb"], "have + V3 → กริยาช่วย"]
      ] },
    { id: "adjectives", title: "Adjectives: ตำแหน่ง, -ed/-ing, ลำดับ", html: `
<h4>1) ตำแหน่ง</h4>
<ul><li>หน้าคำนาม (attributive): <i>a <b>chronic</b> disease</i></li>
<li>หลัง linking verbs (predicative): be, become, get, seem, appear, look, feel, sound, taste, smell, remain, stay — <i>She <b>seems tired</b>.</i></li>
<li>บางคำใช้ได้เฉพาะหลัง be: <b>afraid, alive, alone, asleep, awake, aware, ill (BrE)</b> — <i>The baby is <b>asleep</b>.</i> (✗ an asleep baby → <i>a sleeping baby</i>)</li>
<li>หลังคำว่า something/anyone/nothing: <i>something <b>important</b></i></li></ul>
<h4>2) -ed vs -ing (ออกสอบบ่อยมาก)</h4>
<table class="tbl"><tr><th>-ed</th><th>-ing</th></tr>
<tr><td>ความรู้สึกของคน (ผู้รู้สึก)</td><td>สิ่งที่ทำให้เกิดความรู้สึก</td></tr>
<tr><td><i>I was <b>bored</b>.</i></td><td><i>The lecture was <b>boring</b>.</i></td></tr>
<tr><td><i>She is <b>interested</b> in biology.</i></td><td><i>Biology is <b>interesting</b>.</i></td></tr></table>
<p>คู่อื่นๆ: excited/exciting, confused/confusing, tired/tiring, surprised/surprising, embarrassed/embarrassing, satisfied/satisfying, frightened/frightening, exhausted/exhausting</p>
<p class="note">💡 คนก็เป็น -ing ได้ถ้า "ทำให้คนอื่นรู้สึก": <i>He is a <b>boring</b> person.</i> (เขาน่าเบื่อ) ≠ <i>He is <b>bored</b>.</i> (เขารู้สึกเบื่อ)</p>
<h4>3) ลำดับคุณศัพท์ (OSASCOMP)</h4>
<p><b>O</b>pinion → <b>S</b>ize → <b>A</b>ge → <b>S</b>hape → <b>C</b>olour → <b>O</b>rigin → <b>M</b>aterial → <b>P</b>urpose + noun</p>
<p><i>a <b>lovely little old</b> house</i> · <i>a <b>big black Japanese</b> car</i> · <i>a <b>small plastic medicine</b> bottle</i></p>
<p class="muted">ปกติใช้คุณศัพท์ไม่เกิน 2–3 ตัวหน้าคำนามเดียว</p>`,
      quiz: [
        ["I was really ______ by the result of the experiment.", ["surprised", "surprising", "surprise", "surprisingly"], "คนรู้สึก → -ed"],
        ["The final chapter of the book is very ______.", ["confusing", "confused", "confuse", "confusion"], "สิ่งที่ทำให้สับสน → -ing"],
        ["Which is correct?", ["The patient is still asleep.", "The asleep patient is resting.", "He is an asleep patient.", "An asleep child is quiet."], "asleep ใช้หลัง be เท่านั้น"],
        ["Choose the correct order: a ______ bag.", ["nice small leather", "leather nice small", "small nice leather", "nice leather small"], "Opinion → Size → Material"],
        ["Have you heard anything ______ about the exam?", ["new", "newly", "news", "newness"], "anything + adjective"],
        ["After the 10-km run, I felt completely ______.", ["exhausted", "exhausting", "exhaust", "exhaustion"], "feel + adj ความรู้สึกของคน → -ed"]
      ] },
    { id: "adverbs", title: "Adverbs: การสร้าง, ตำแหน่ง, ความถี่", html: `
<h4>1) การสร้าง adverb จาก adjective</h4>
<ul><li>ทั่วไป + ly: quick → quickly</li>
<li>-y → -ily: easy → easily, happy → happily</li>
<li>-le → -ly: possible → possibly, gentle → gently</li>
<li>-ic → -ically: scientific → scientifically, basic → basically (ยกเว้น public → publicly)</li>
<li>ผิดปกติ: good → <b>well</b> ; fast, hard, late, early → รูปเดิม</li></ul>
<h4>2) ชนิดและตำแหน่ง</h4>
<table class="tbl"><tr><th>ชนิด</th><th>ตำแหน่งปกติ</th><th>ตัวอย่าง</th></tr>
<tr><td>Manner (อย่างไร)</td><td>หลังกริยา/หลังกรรม</td><td>She explained the answer <b>clearly</b>.</td></tr>
<tr><td>Frequency (บ่อยแค่ไหน)</td><td>หน้ากริยาแท้ / หลัง be / หลังกริยาช่วยตัวแรก</td><td>I <b>usually</b> walk. · He is <b>always</b> late. · I have <b>never</b> seen it.</td></tr>
<tr><td>Degree (มาก/น้อย)</td><td>หน้า adj/adv</td><td><b>extremely</b> important, <b>quite</b> slowly</td></tr>
<tr><td>Comment / Sentence</td><td>ต้นประโยค + comma</td><td><b>Unfortunately</b>, the trial failed.</td></tr>
<tr><td>Place → Time</td><td>ท้ายประโยค (สถานที่ก่อนเวลา)</td><td>We met <b>at the library yesterday</b>.</td></tr></table>
<p class="note">💡 ห้ามวาง adverb คั่นระหว่างกริยากับกรรม: ✗ <i>She speaks <u>very well</u> English.</i> → ✓ <i>She speaks English very well.</i></p>
<h4>3) Adverb ที่ความหมายเปลี่ยนเมื่อเติม -ly</h4>
<p>hard (หนัก) / <b>hardly</b> (แทบไม่) · late (สาย) / <b>lately</b> (ช่วงนี้) · near (ใกล้) / <b>nearly</b> (เกือบ) · high (สูง) / <b>highly</b> (อย่างมาก: highly effective)</p>`,
      quiz: [
        ["She speaks ______.", ["English very well", "very well English", "English very good", "very good English well"], "กริยา + กรรม + adverb (ห้ามคั่นกรรม)"],
        ["I have ______ been to Japan.", ["never", "ever not", "not never", "no ever"], "frequency adverb หลังกริยาช่วยตัวแรก"],
        ["The vaccine is ______ effective against the virus.", ["highly", "high", "highness", "higher"], "highly = อย่างมาก"],
        ["I've been very busy ______.", ["lately", "late", "latest", "later on"], "lately = ช่วงนี้"],
        ["The adverb form of 'scientific' is ______.", ["scientifically", "scientificly", "scientificaly", "sciencely"], "-ic → -ically"],
        ["He is ______ late for class.", ["always", "always is", "is always late always", "ever"], "frequency adverb ตามหลัง be"]
      ] },
    { id: "prep-conj", title: "Prepositions: in / on / at และบุพบทที่ใช้คู่คำ", html: `
<h4>1) เวลา</h4>
<table class="tbl"><tr><th>at</th><th>on</th><th>in</th></tr>
<tr><td>เวลาแน่นอน: at 7 a.m., at noon, at night, at the weekend (BrE)</td><td>วัน/วันที่: on Monday, on 5 May, on my birthday, on Monday morning</td><td>เดือน ปี ฤดู ช่วงของวัน: in May, in 2026, in summer, in the morning</td></tr></table>
<p class="muted">ไม่ใส่บุพบทหน้า this/next/last/every: <i>next week, last year, every day</i></p>
<h4>2) สถานที่</h4>
<p><b>at</b> = จุด (at the bus stop, at school) · <b>on</b> = พื้นผิว/เส้น (on the table, on the wall, on the second floor) · <b>in</b> = ภายในพื้นที่ (in the lab, in Bangkok, in the box)</p>
<h4>3) Dependent prepositions (คำที่ต้องใช้คู่บุพบทเฉพาะ)</h4>
<table class="tbl">
<tr><th>Adjective + prep</th><td>interested <b>in</b>, good <b>at</b>, afraid <b>of</b>, responsible <b>for</b>, similar <b>to</b>, different <b>from</b>, aware <b>of</b>, capable <b>of</b>, allergic <b>to</b></td></tr>
<tr><th>Verb + prep</th><td>depend <b>on</b>, consist <b>of</b>, suffer <b>from</b>, apply <b>for</b> (a job)/<b>to</b> (a university), result <b>in</b> (ทำให้เกิด) / result <b>from</b> (เกิดจาก), focus <b>on</b>, contribute <b>to</b></td></tr>
<tr><th>Noun + prep</th><td>increase <b>in</b>, cause <b>of</b>, solution <b>to</b>, reason <b>for</b>, effect <b>on</b>, access <b>to</b></td></tr></table>
<p class="note">💡 กริยาที่ <b>ไม่</b> ต้องมีบุพบท: discuss (✗ discuss about), enter (✗ enter into a room), reach (✗ reach to), marry, attend, approach</p>`,
      quiz: [
        ["The lecture starts ______ 9 a.m. ______ Monday.", ["at / on", "on / at", "in / on", "at / in"], "at + เวลา, on + วัน"],
        ["Smoking can result ______ lung cancer.", ["in", "from", "to", "of"], "result in = ทำให้เกิด"],
        ["She is allergic ______ peanuts.", ["to", "with", "of", "for"], "allergic to"],
        ["We discussed ______ for two hours.", ["the problem", "about the problem", "on the problem", "of the problem"], "discuss ไม่ต้องมีบุพบท"],
        ["The team consists ______ five researchers.", ["of", "in", "from", "with"], "consist of"],
        ["There has been a sharp increase ______ the number of cases.", ["in", "of", "on", "at"], "increase in + สิ่งที่เพิ่ม"]
      ] },
    { id: "conjunctions", title: "Conjunctions: คำสันธาน 3 ประเภท", html: `
<p>คำสันธาน <b>เชื่อม</b> คำ วลี หรืออนุประโยคเข้าด้วยกัน — แบ่งเป็น 3 ประเภท</p>
<table class="tbl"><tr><th>ประเภท</th><th>คำ</th><th>ตัวอย่าง</th></tr>
<tr><td><b>Coordinating</b> (เชื่อมส่วนที่เท่ากัน)</td><td>for, and, nor, but, or, yet, so (FANBOYS)</td><td><i>I was tired, <b>but</b> I kept going.</i></td></tr>
<tr><td><b>Subordinating</b> (นำอนุประโยค)</td><td>although, because, since, when, while, if, unless, until, whereas, so that</td><td><i><b>Although</b> I was tired, I kept going.</i></td></tr>
<tr><td><b>Correlative</b> (มาเป็นคู่)</td><td>both...and, either...or, neither...nor, not only...but also, whether...or</td><td><i><b>Both</b> biology <b>and</b> chemistry are required.</i></td></tr></table>
<h4>Correlative: โครงสร้างคู่ขนาน</h4>
<p>สิ่งที่ตามหลังแต่ละคำในคู่ต้องเป็นชนิดเดียวกัน: <i>She is <b>not only</b> <u>clever</u> <b>but also</b> <u>kind</u>.</i> (adj–adj) · ✗ <i>not only clever but also has kindness</i></p>
<h4>Conjunction ≠ Sentence connector ≠ Preposition</h4>
<p><i><b>but</b>/<b>although</b> (conjunction) · <b>however</b> (connector, ขึ้นประโยคใหม่) · <b>despite</b> (preposition + noun)</i></p>
<p class="note">💡 ดูรายละเอียดเชิงลึกเรื่องเครื่องหมายวรรคตอนและการแปลงประโยคได้ในบท <a href="#/english/grammar/connectors">Conjunctions vs Sentence Connectors</a></p>`,
      quiz: [
        ["I wanted to go, ______ I was too busy.", ["but", "although", "despite", "however"], "coordinating ขัดแย้ง + comma → but"],
        ["______ my brother nor I can swim.", ["Neither", "Either", "Both", "Not only"], "คู่ neither...nor"],
        ["She speaks ______ English and Chinese fluently.", ["both", "either", "neither", "whether"], "คู่ both...and"],
        ["______ you like it or not, you have to take the test.", ["Whether", "If", "Either", "Unless"], "คู่ whether...or"],
        ["Which conjunction is SUBORDINATING?", ["because", "and", "but", "or"], "because นำอนุประโยค"],
        ["The new method is not only faster ______ cheaper.", ["but also", "and also", "or", "nor"], "not only...but also"]
      ] },
    { id: "determiners", title: "Determiners: คำนำหน้านาม", html: `
<p>Determiner วาง <b>หน้าคำนาม</b> เพื่อบอกว่า "อันไหน / ของใคร / เท่าไร" — Longman และ Cambridge จัดเป็นชนิดคำแยก (ตำราไทยบางเล่มรวมกับ adjective)</p>
<table class="tbl"><tr><th>กลุ่ม</th><th>คำ</th><th>ตัวอย่าง</th></tr>
<tr><td>Articles</td><td>a, an, the</td><td><i><b>the</b> heart</i></td></tr>
<tr><td>Demonstratives</td><td>this, that, these, those</td><td><i><b>these</b> results</i></td></tr>
<tr><td>Possessives</td><td>my, your, his, her, its, our, their</td><td><i><b>our</b> project</i></td></tr>
<tr><td>Quantifiers</td><td>some, any, many, much, few, little, several, all, both, each, every, no, enough</td><td><i><b>several</b> studies</i></td></tr>
<tr><td>Numbers</td><td>one, two, first, second</td><td><i><b>the first</b> patient</i></td></tr>
<tr><td>Question words</td><td>which, what, whose</td><td><i><b>Which</b> book?</i></td></tr></table>
<h4>จุดที่ออกสอบ</h4>
<ul><li><b>this/that</b> + เอกพจน์/นับไม่ได้ · <b>these/those</b> + พหูพจน์: <i>this information, these data</i></li>
<li><b>few / a few</b> (+ นับได้) · <b>little / a little</b> (+ นับไม่ได้): <i><b>a few</b> = มีบ้าง (บวก)</i> · <i><b>few</b> = แทบไม่มี (ลบ)</i> — <i>Few students passed.</i> (แย่) vs <i>A few students passed.</i> (มีบ้าง)</li>
<li><b>each</b> (ทีละคนแยกกัน, 2 ขึ้นไป) vs <b>every</b> (ทุกคนรวมกัน, 3 ขึ้นไป) — ทั้งคู่ + นามเอกพจน์</li>
<li><b>some</b> ในประโยคบอกเล่า/ขอ/เสนอ · <b>any</b> ในปฏิเสธ/คำถาม: <i>Would you like <b>some</b> tea?</i> · <i>I don't have <b>any</b> money.</i></li>
<li>ห้ามใช้ determiner ซ้อนกัน: ✗ <i>the my book</i> → ✓ <i>my book</i> / <i>the book of mine</i></li></ul>`,
      quiz: [
        ["I have ______ friends in Japan, so I'm not lonely there.", ["a few", "few", "a little", "little"], "มีบ้าง (บวก) + นับได้ → a few"],
        ["There's ______ hope of finding survivors now. (แทบไม่มี)", ["little", "a little", "few", "a few"], "แทบไม่มี + นับไม่ได้ → little"],
        ["______ results are very surprising.", ["These", "This", "That", "A"], "results พหูพจน์ → these"],
        ["Would you like ______ water?", ["some", "any", "many", "a"], "เสนอ → some"],
        ["______ student in the class has a laptop. (ทุกคน)", ["Every", "All", "Both", "Many"], "Every + นามเอกพจน์"],
        ["Which is correct?", ["my new phone", "the my new phone", "my the new phone", "a my new phone"], "ห้ามซ้อน determiner"]
      ] },
    { id: "interjections", title: "Interjections: คำอุทาน", html: `
<p>คำอุทาน แสดง <b>อารมณ์/ปฏิกิริยา</b> มักอยู่ต้นประโยค ตามด้วย ! หรือ , — ใช้ในภาษาพูดและบทสนทนา (ไม่ใช้ในเรียงความทางการ)</p>
<table class="tbl"><tr><th>คำ</th><th>อารมณ์/การใช้</th><th>ตัวอย่าง</th></tr>
<tr><td>Wow!</td><td>ประหลาดใจ ทึ่ง</td><td><i>Wow! You got full marks!</i></td></tr>
<tr><td>Oh! / Oh no!</td><td>ตกใจ / เสียใจ</td><td><i>Oh no, I forgot my homework.</i></td></tr>
<tr><td>Oops!</td><td>ทำพลาดเล็กน้อย</td><td><i>Oops, I dropped it.</i></td></tr>
<tr><td>Ouch! / Ow!</td><td>เจ็บ</td><td><i>Ouch! That hurt.</i></td></tr>
<tr><td>Ugh!</td><td>รังเกียจ/รำคาญ</td><td><i>Ugh, this medicine tastes awful.</i></td></tr>
<tr><td>Phew!</td><td>โล่งใจ</td><td><i>Phew! I passed.</i></td></tr>
<tr><td>Hmm</td><td>ลังเล/กำลังคิด</td><td><i>Hmm, I'm not sure.</i></td></tr>
<tr><td>Well, ...</td><td>เริ่มตอบ/ลังเล</td><td><i>Well, it depends.</i></td></tr>
<tr><td>Hooray! / Yay!</td><td>ดีใจ</td><td><i>Hooray! We won!</i></td></tr></table>
<p class="note">💡 ในพาร์ท Speaking, <b>Well, ... / Hmm, ... / Actually, ...</b> ช่วยซื้อเวลาคิดได้อย่างเป็นธรรมชาติ</p>`,
      quiz: [
        ["\"______! I just cut my finger.\"", ["Ouch", "Hooray", "Phew", "Wow"], "เจ็บ → Ouch"],
        ["\"______! I thought I'd failed, but I passed.\"", ["Phew", "Ouch", "Ugh", "Oops"], "โล่งใจ → Phew"],
        ["\"______, I spilled my coffee.\"", ["Oops", "Hooray", "Phew", "Wow"], "ทำพลาด → Oops"],
        ["\"______, this medicine tastes horrible.\"", ["Ugh", "Hooray", "Wow", "Phew"], "รังเกียจ → Ugh"],
        ["Which is NOT appropriate in a formal essay?", ["Wow! The results were amazing.", "The results were remarkable.", "The results exceeded expectations.", "The findings were significant."], "interjection ไม่ใช้ในงานเขียนทางการ"],
        ["\"Is it a good idea?\" \"______, it depends on the situation.\"", ["Well", "Ouch", "Oops", "Hooray"], "เริ่มตอบ/ลังเล → Well"]
      ] }
  ],

  tenses: [
    { id: "present", title: "Present Simple vs Present Continuous", html: `
<table class="tbl"><tr><th>Present Simple (V1/V-s)</th><th>Present Continuous (am/is/are + V-ing)</th></tr>
<tr><td>ความจริงทั่วไป/วิทยาศาสตร์: <i>Water <b>boils</b> at 100°C.</i></td><td>กำลังเกิดขณะพูด: <i>She <b>is taking</b> a test now.</i></td></tr>
<tr><td>นิสัย/กิจวัตร: <i>I <b>study</b> every evening.</i></td><td>ชั่วคราวช่วงนี้: <i>I'<b>m staying</b> with my aunt this month.</i></td></tr>
<tr><td>ตารางเวลาแน่นอน: <i>The train <b>leaves</b> at 8.</i></td><td>แผนในอนาคตที่นัดไว้แล้ว: <i>I'<b>m meeting</b> Dr Lee tomorrow.</i></td></tr>
<tr><td>สภาพถาวร: <i>She <b>lives</b> in Bangkok.</i></td><td>กำลังเปลี่ยนแปลง: <i>The climate <b>is getting</b> warmer.</i></td></tr>
<tr><td></td><td>บ่นพฤติกรรมซ้ำๆ (+always): <i>He'<b>s always losing</b> his keys!</i></td></tr></table>
<h4>การเติม -s / -es (he/she/it)</h4>
<p>-s, -ss, -sh, -ch, -x, -o → <b>-es</b> (watches, goes) · พยัญชนะ + y → <b>-ies</b> (studies) แต่ สระ + y → -s (plays) · have → <b>has</b></p>
<h4>Signal words</h4>
<p><b>Simple:</b> always, usually, often, every day, on Mondays · <b>Continuous:</b> now, right now, at the moment, currently, these days, Look!/Listen!</p>`,
      quiz: [
        ["Look! The baby ______.", ["is sleeping", "sleeps", "sleep", "has slept"], "Look! = กำลังเกิด"],
        ["The human heart ______ about 100,000 times a day.", ["beats", "is beating", "beat", "are beating"], "ความจริงทั่วไป"],
        ["My brother ______ in Chiang Mai this semester, but he usually lives in Bangkok.", ["is staying", "stays", "stay", "has stay"], "ชั่วคราว (this semester)"],
        ["She ______ biology every evening.", ["studies", "studys", "is study", "study"], "กิจวัตร + ประธานเอกพจน์ → studies"],
        ["The number of electric cars ______ quickly.", ["is increasing", "increase", "are increasing", "increasing"], "แนวโน้มกำลังเปลี่ยน + The number (เอกพจน์)"],
        ["The exam ______ at 9 a.m. tomorrow, according to the timetable.", ["starts", "is start", "start", "starting"], "ตารางเวลาแน่นอน → Present Simple"]
      ] },
    { id: "perfect", title: "Present Perfect vs Present Perfect Continuous", html: `
<h4>Present Perfect (have/has + V3)</h4>
<ul><li>ประสบการณ์ (ไม่ระบุเวลา): <i>I <b>have visited</b> Japan twice.</i></li>
<li>ผลยังเห็นอยู่ตอนนี้: <i>I'<b>ve lost</b> my key.</i> (ตอนนี้ไม่มีกุญแจ)</li>
<li>เริ่มในอดีตต่อเนื่องถึงตอนนี้ (กับ stative verbs): <i>I'<b>ve known</b> her for ten years.</i></li>
<li>เพิ่งเกิด: <i>She'<b>s just finished</b>.</i></li>
<li>จำนวนครั้ง/ปริมาณที่ทำได้ "จนถึงตอนนี้": <i>I'<b>ve read</b> three chapters.</i></li></ul>
<h4>Present Perfect Continuous (have/has been + V-ing)</h4>
<ul><li>เน้น <b>ระยะเวลา</b> ของการกระทำที่ยังทำอยู่: <i>I'<b>ve been studying</b> for three hours.</i></li>
<li>อธิบายสิ่งที่เห็นตอนนี้ (ร่องรอย): <i>Your eyes are red. <b>Have</b> you <b>been crying</b>?</i></li></ul>
<h4>เปรียบเทียบ</h4>
<table class="tbl"><tr><th>Perfect = ผลลัพธ์/จำนวน</th><th>Perfect Continuous = ระยะเวลา/กิจกรรม</th></tr>
<tr><td><i>I've written <b>two essays</b>.</i></td><td><i>I've been writing essays <b>all morning</b>.</i></td></tr></table>
<h4>for vs since</h4>
<p><b>for</b> + ช่วงเวลา (for 3 years, for a long time) · <b>since</b> + จุดเริ่ม (since 2020, since Monday, since I was a child)</p>
<p class="note">💡 already (บอกเล่า, กลางประโยค) · yet (คำถาม/ปฏิเสธ, ท้ายประโยค) · just (เพิ่ง) · ever/never (ประสบการณ์) · so far, up to now</p>`,
      quiz: [
        ["I ______ here since 2019.", ["have lived", "live", "lived", "am living"], "since + จุดเวลา ต่อเนื่องถึงตอนนี้"],
        ["She's tired because she ______ all day.", ["has been working", "has worked twice", "works", "worked yesterday"], "อธิบายสภาพตอนนี้จากกิจกรรมต่อเนื่อง"],
        ["I ______ three practice tests so far.", ["have done", "have been doing", "did", "do"], "จำนวน (three tests) → Present Perfect"],
        ["Have you finished your homework ______?", ["yet", "already ever", "since", "just now"], "คำถาม → yet ท้ายประโยค"],
        ["We have been waiting ______ two hours.", ["for", "since", "during", "from"], "for + ระยะเวลา"],
        ["I ______ her for ten years. (know)", ["have known", "have been knowing", "know", "am knowing"], "know เป็น stative verb ไม่ใช้ continuous"]
      ] },
    { id: "past-vs-perfect", title: "Past Simple vs Present Perfect", html: `
<table class="tbl"><tr><th>Past Simple</th><th>Present Perfect</th></tr>
<tr><td>เหตุการณ์จบแล้ว + <b>รู้/ระบุเวลา</b></td><td>ไม่ระบุเวลา / เชื่อมกับปัจจุบัน</td></tr>
<tr><td><i>I <b>went</b> to Japan <b>last year</b>.</i></td><td><i>I <b>have been</b> to Japan.</i></td></tr>
<tr><td>yesterday, ago, last ..., in 2020, when I was young, What time...?, When...?</td><td>ever, never, already, yet, just, so far, recently, since, for (ถึงตอนนี้)</td></tr>
<tr><td>ช่วงเวลาที่ <b>จบไปแล้ว</b>: <i>I <b>saw</b> him this morning.</i> (พูดตอนบ่าย)</td><td>ช่วงเวลาที่ <b>ยังไม่จบ</b>: <i>I <b>haven't seen</b> him this morning.</i> (ยังเช้าอยู่)</td></tr></table>
<p class="note">💡 ห้ามใช้ <b>When</b> กับ Present Perfect: ✗ <i>When have you arrived?</i> → ✓ <i>When did you arrive?</i></p>
<h4>been vs gone</h4>
<p><i>She has <b>been</b> to Paris.</i> = เคยไปและกลับมาแล้ว · <i>She has <b>gone</b> to Paris.</i> = ไปแล้วและยังอยู่ที่นั่น</p>
<h4>Past Simple: กริยาผิดปกติที่ควรรู้</h4>
<p>begin–began–begun · bring–brought–brought · catch–caught–caught · choose–chose–chosen · fall–fell–fallen · feel–felt–felt · lead–led–led · rise–rose–risen · seek–sought–sought · spread–spread–spread · teach–taught–taught · write–wrote–written</p>`,
      quiz: [
        ["When ______ the results?", ["did you get", "have you got", "you got", "have you been getting"], "When → Past Simple"],
        ["I ______ him two days ago.", ["saw", "have seen", "see", "had been seeing"], "ago → Past Simple"],
        ["\"Where's Mai?\" \"She ______ to the library. She'll be back soon.\"", ["has gone", "has been", "went ever", "is gone to"], "ไปแล้วยังไม่กลับ → has gone"],
        ["______ you ever ______ sushi?", ["Have / eaten", "Did / ate", "Have / ate", "Did / eaten"], "ever = ประสบการณ์ → Present Perfect"],
        ["The virus ______ quickly across the country in 2020.", ["spread", "spreaded", "has spread", "spreads"], "in 2020 + spread (V2 = spread)"],
        ["Penicillin ______ millions of lives since its discovery.", ["has saved", "saved", "saves", "was saving"], "since → Present Perfect"]
      ] },
    { id: "past", title: "Past Continuous, Past Perfect (Continuous)", html: `
<h4>Past Continuous (was/were + V-ing)</h4>
<ul><li>กำลังทำอยู่ ณ เวลาหนึ่งในอดีต: <i>At 8 p.m. I <b>was studying</b>.</i></li>
<li>ถูกขัดจังหวะ (ยาว + สั้น): <i>I <b>was walking</b> home <b>when</b> it <b>started</b> to rain.</i></li>
<li>สองเหตุการณ์เกิดพร้อมกัน: <i><b>While</b> I <b>was cooking</b>, my sister <b>was cleaning</b>.</i></li>
<li>ฉากหลังของเรื่องเล่า: <i>The sun <b>was shining</b> and birds <b>were singing</b>.</i></li></ul>
<p class="note">💡 <b>when</b> + เหตุการณ์สั้น (Past Simple) · <b>while</b> + เหตุการณ์ยาว (Past Continuous)</p>
<h4>Past Perfect (had + V3)</h4>
<p>เกิด <b>ก่อน</b> อีกเหตุการณ์ในอดีต (อดีตของอดีต):</p>
<ul><li><i>When I arrived, the film <b>had</b> already <b>started</b>.</i> (หนังเริ่มก่อน แล้วฉันมาถึง)</li>
<li>เทียบ: <i>When I arrived, the film <b>started</b>.</i> (ฉันมาถึง แล้วหนังเริ่ม)</li>
<li>มักใช้กับ before, after, by the time, already, never ... before</li></ul>
<h4>Past Perfect Continuous (had been + V-ing)</h4>
<p>เน้นระยะเวลาที่ทำต่อเนื่องก่อนเหตุการณ์ในอดีต: <i>She was tired because she <b>had been working</b> for 12 hours.</i></p>`,
      quiz: [
        ["I ______ TV when the power went out.", ["was watching", "watched", "had watched", "am watching"], "เหตุการณ์ยาวถูกขัดจังหวะ"],
        ["By the time the doctor arrived, the patient ______.", ["had already woken up", "already wakes up", "has already woken up", "was already wake up"], "เกิดก่อนเหตุการณ์ในอดีต"],
        ["______ I was revising, my phone rang three times.", ["While", "When I", "During", "For"], "while + การกระทำยาว"],
        ["When we got to the station, the train ______, so we had to wait an hour for the next one.", ["had left", "left", "was leaving", "leaves"], "รถไฟออกไปก่อนเรามาถึง"],
        ["His eyes were red because he ______ for hours.", ["had been reading", "has been reading", "reads", "is reading"], "ระยะเวลาก่อนจุดหนึ่งในอดีต"],
        ["She ______ never ______ snow before she went to Japan.", ["had / seen", "has / seen", "was / seeing", "did / see"], "never ... before + อดีต → Past Perfect"]
      ] },
    { id: "future", title: "Future: will / going to / Present forms / Future Perfect", html: `
<table class="tbl"><tr><th>รูป</th><th>ใช้เมื่อ</th><th>ตัวอย่าง</th></tr>
<tr><td><b>will</b></td><td>ตัดสินใจทันที, คาดการณ์ (ความเห็น), สัญญา, เสนอตัว</td><td><i>I'<b>ll</b> help you. · I think it <b>will</b> rain.</i></td></tr>
<tr><td><b>be going to</b></td><td>ตั้งใจ/วางแผนไว้แล้ว, คาดการณ์จากหลักฐานที่เห็น</td><td><i>I'm <b>going to</b> apply for medicine. · Look at the clouds — it's <b>going to</b> rain.</i></td></tr>
<tr><td><b>Present Continuous</b></td><td>นัดหมาย/จัดการไว้แล้ว</td><td><i>I'<b>m seeing</b> the dentist on Friday.</i></td></tr>
<tr><td><b>Present Simple</b></td><td>ตารางเวลา</td><td><i>The exam <b>starts</b> at 9.</i></td></tr>
<tr><td><b>will be + V-ing</b></td><td>กำลังทำอยู่ ณ เวลาในอนาคต</td><td><i>This time tomorrow I'<b>ll be flying</b> to London.</i></td></tr>
<tr><td><b>will have + V3</b></td><td>เสร็จก่อนเวลาในอนาคต (by ...)</td><td><i>By 2030, I'<b>ll have graduated</b>.</i></td></tr>
<tr><td><b>will have been + V-ing</b></td><td>ระยะเวลาถึงจุดในอนาคต</td><td><i>By June, I'<b>ll have been studying</b> English for 10 years.</i></td></tr></table>
<h4>Time clauses</h4>
<p>หลัง <b>when, before, after, as soon as, until, once, by the time, if, unless</b> ใช้ <b>Present</b> แม้พูดถึงอนาคต:</p>
<p><i>I'll call you <b>when</b> I <b>get</b> home.</i> (✗ when I will get) · <i>I'll start <b>after</b> I'<b>ve finished</b> this.</i></p>`,
      quiz: [
        ["\"The phone's ringing.\" \"I ______ it.\"", ["'ll get", "'m going to get", "get", "'ll have got"], "ตัดสินใจทันที → will"],
        ["Look at those dark clouds! It ______ rain.", ["is going to", "will have", "rains", "is raining to"], "คาดการณ์จากหลักฐาน → going to"],
        ["I ______ Dr Somchai at 3 p.m. tomorrow — it's in my calendar.", ["am meeting", "meet", "will have met", "met"], "นัดหมายแล้ว → Present Continuous"],
        ["By the end of this year, I ______ all 3,000 words.", ["will have learned", "will learn", "learn", "am learning"], "By + อนาคต → Future Perfect"],
        ["Please wait here until the nurse ______ your name.", ["calls", "will call", "is going to call", "called"], "until (time clause) → Present"],
        ["This time next week, we ______ on the beach.", ["will be lying", "will lie", "lie", "will have lain"], "กำลังทำ ณ เวลาในอนาคต"]
      ] },
    { id: "stative", title: "Stative Verbs (กริยาที่ไม่ใช้ continuous)", html: `
<p>Stative verbs บอก <b>สภาพ</b> ไม่ใช่การกระทำ จึงปกติไม่ใช้รูป -ing (continuous)</p>
<table class="tbl"><tr><th>กลุ่ม</th><th>คำ</th></tr>
<tr><td>ความคิด/ความรู้</td><td>know, believe, understand, realise, remember, mean, suppose, doubt</td></tr>
<tr><td>ความรู้สึก/ความชอบ</td><td>like, love, hate, prefer, want, wish, need</td></tr>
<tr><td>การครอบครอง</td><td>have (= own), own, belong, possess</td></tr>
<tr><td>ประสาทสัมผัส/ลักษณะ</td><td>see, hear, smell, taste, seem, appear, look like, sound</td></tr>
<tr><td>อื่นๆ</td><td>contain, consist, include, depend, matter, cost, weigh</td></tr></table>
<h4>คำที่เป็นได้ทั้งสองแบบ (ความหมายเปลี่ยน)</h4>
<table class="tbl"><tr><th>Stative</th><th>Action (ใช้ -ing ได้)</th></tr>
<tr><td><i>I <b>think</b> it's right.</i> (เห็นว่า)</td><td><i>I'<b>m thinking</b> about my future.</i> (กำลังคิด)</td></tr>
<tr><td><i>She <b>has</b> a car.</i> (มี)</td><td><i>She'<b>s having</b> lunch.</i> (กำลังกิน)</td></tr>
<tr><td><i>This soup <b>tastes</b> salty.</i> (มีรส)</td><td><i>The chef <b>is tasting</b> the soup.</i> (กำลังชิม)</td></tr>
<tr><td><i>I <b>see</b> what you mean.</i> (เข้าใจ)</td><td><i>I'<b>m seeing</b> the doctor today.</i> (มีนัดพบ)</td></tr>
<tr><td><i>The baby <b>weighs</b> 3 kg.</i> (หนัก)</td><td><i>The nurse <b>is weighing</b> the baby.</i> (กำลังชั่ง)</td></tr></table>`,
      quiz: [
        ["This bag ______ to my sister.", ["belongs", "is belonging", "belong", "has belonging"], "belong เป็น stative"],
        ["I ______ about applying for a scholarship. (กำลังพิจารณา)", ["am thinking", "think", "thinks", "have think"], "think about = กำลังคิด (action)"],
        ["The new drug ______ three active ingredients.", ["contains", "is containing", "contain", "containing"], "contain เป็น stative"],
        ["We ______ dinner when you called.", ["were having", "had had", "have", "were have"], "have = กิน (action) ใช้ continuous ได้"],
        ["Which sentence is correct?", ["I understand the question now.", "I am understanding the question now.", "I'm understand the question.", "I am understood the question now."], "understand เป็น stative"],
        ["The doctor ______ the patient right now.", ["is weighing", "weighs", "weigh", "weighed now"], "weigh = ชั่ง (action) + right now"]
      ] }
  ],

  sva: [
    { id: "real-subject", title: "หาประธานตัวจริง", html: `
<p>กริยาต้องสอดคล้องกับ <b>หัวของประธาน (head noun)</b> — ข้ามส่วนขยายทั้งหมดไปก่อน</p>
<table class="tbl"><tr><th>ส่วนขยายที่ต้องข้าม</th><th>ตัวอย่าง</th></tr>
<tr><td>บุพบทวลี (of, in, with...)</td><td><i>The <b>effect</b> of these drugs <b>is</b> unclear.</i></td></tr>
<tr><td>Relative clause</td><td><i>The <b>students</b> who passed the test <b>are</b> happy.</i></td></tr>
<tr><td>Reduced clause</td><td><i>The <b>book</b> written by those scientists <b>was</b> popular.</i></td></tr>
<tr><td>as well as / along with / together with / including / in addition to</td><td><i>The <b>teacher</b>, as well as her students, <b>was</b> invited.</i></td></tr></table>
<h4>ประธานพิเศษ</h4>
<ul><li>Gerund / to-infinitive / what-clause / that-clause → <b>เอกพจน์</b>: <i><b>Eating</b> vegetables <b>is</b> healthy. <b>What</b> we need <b>is</b> more time.</i></li>
<li>A <b>and</b> B → พหูพจน์: <i>Biology and chemistry <b>are</b> my favourite subjects.</i> (ยกเว้นเป็นสิ่งเดียวกัน: <i>Fish and chips <b>is</b> a British dish.</i>)</li></ul>
<h4>There is / There are</h4>
<p>ดูคำนามที่ตามหลัง: <i>There <b>is</b> a book.</i> · <i>There <b>are</b> many reasons.</i> · <i>There <b>is</b> some water.</i></p>`,
      quiz: [
        ["The quality of the samples ______ poor.", ["was", "were", "are", "have been"], "หัวประธาน = quality"],
        ["The scientists who discovered the gene ______ awarded a prize.", ["were", "was", "is", "has been"], "หัวประธาน = scientists"],
        ["Learning new words every day ______ your vocabulary.", ["improves", "improve", "are improving", "have improved"], "Gerund เป็นประธาน → เอกพจน์"],
        ["The doctor, together with three nurses, ______ in the room.", ["is", "are", "were", "have been"], "together with ไม่นับรวม → doctor"],
        ["There ______ several reasons for the delay.", ["are", "is", "was", "has been"], "There + several reasons (พหูพจน์)"],
        ["What students really need ______ more practice.", ["is", "are", "were", "have been"], "what-clause เป็นประธาน → เอกพจน์"]
      ] },
    { id: "indefinite", title: "Each / Every / None / A number of / ปริมาณ", html: `
<table class="tbl"><tr><th>เอกพจน์เสมอ</th><td>each, every, either, neither (เมื่อใช้เดี่ยว), everyone, everybody, everything, someone, anyone, no one, nobody, nothing — <i>Every student <b>has</b>... Everyone <b>knows</b>... Each of the boys <b>has</b>...</i></td></tr>
<tr><th>พหูพจน์เสมอ</th><td>both, few, many, several, others — <i>Both <b>are</b> correct.</i></td></tr>
<tr><th>ขึ้นกับนามที่ตาม</th><td>all, some, most, any, half, a lot of, part of, % of, none of — <i>Most of the <b>water is</b>... Most of the <b>students are</b>...</i></td></tr></table>
<h4>A number of vs The number of</h4>
<p><b>A number of</b> + พหูพจน์ = "หลาย" → กริยาพหูพจน์: <i>A number of patients <b>have</b> recovered.</i><br>
<b>The number of</b> + พหูพจน์ = "จำนวน" → กริยาเอกพจน์: <i>The number of patients <b>has</b> fallen.</i></p>
<h4>None of</h4>
<p><i>None of the students <b>has/have</b> finished.</i> — ทั้งสองแบบยอมรับ (has เป็นทางการกว่า) ; กับนามนับไม่ได้ใช้เอกพจน์: <i>None of the money <b>was</b> lost.</i></p>
<h4>Percentages & fractions</h4>
<p><i>60% of the <b>students are</b>... · 60% of the <b>water is</b>... · Two-thirds of the <b>students</b> <b>were</b>...</i></p>`,
      quiz: [
        ["Each of the patients ______ a different diet.", ["follows", "follow", "are following", "have followed"], "Each of → เอกพจน์"],
        ["A number of students ______ absent today.", ["are", "is", "was", "has been"], "A number of = หลาย → พหูพจน์"],
        ["The number of cases ______ risen sharply.", ["has", "have", "are", "were"], "The number of → เอกพจน์"],
        ["Most of the information ______ out of date.", ["is", "are", "were", "have been"], "information นับไม่ได้ → เอกพจน์"],
        ["Everybody in the class ______ the answer.", ["knows", "know", "are knowing", "have known"], "Everybody → เอกพจน์"],
        ["Seventy percent of the participants ______ women.", ["were", "was", "is", "has been"], "participants พหูพจน์"]
      ] },
    { id: "pairs", title: "Either/or, Neither/nor, Not only/but also", html: `
<p>เมื่อเชื่อมประธานสองตัวด้วยคู่คำเหล่านี้ กริยาตาม <b>ประธานตัวที่อยู่ใกล้กริยามากที่สุด</b> (proximity rule)</p>
<ul><li><i>Either the teacher or the <b>students are</b> wrong.</i></li>
<li><i>Either the students or the <b>teacher is</b> wrong.</i></li>
<li><i>Neither my parents nor <b>I am</b> going.</i></li>
<li><i>Not only the students but also the <b>teacher was</b> surprised.</i></li></ul>
<h4>ต่างจาก both...and</h4>
<p><i><b>Both</b> the teacher <b>and</b> the students <b>are</b> ready.</i> → พหูพจน์เสมอ</p>
<h4>Either / Neither ใช้เดี่ยว</h4>
<p><i>Neither of the answers <b>is</b> correct.</i> (ทางการ) — ภาษาพูดมักใช้ are ได้ แต่ข้อสอบให้ตอบ <b>is</b></p>`,
      quiz: [
        ["Neither the manager nor the employees ______ happy with the decision.", ["were", "was", "is", "has been"], "ใกล้กริยา = employees"],
        ["Either the students or the teacher ______ to blame.", ["is", "are", "were", "have been"], "ใกล้กริยา = teacher"],
        ["Both the nurse and the doctor ______ tired.", ["are", "is", "was", "has been"], "both...and → พหูพจน์"],
        ["Not only my friends but also my sister ______ coming.", ["is", "are", "were", "have been"], "ใกล้กริยา = sister"],
        ["Neither of the two methods ______ effective. (ภาษาทางการ)", ["is", "are", "were", "have"], "Neither of → เอกพจน์ (ทางการ)"],
        ["Neither my brother nor I ______ good at maths.", ["am", "is", "are", "be"], "ใกล้กริยา = I → am"]
      ] },
    { id: "special-nouns", title: "นามพิเศษ: news, physics, police, collective", html: `
<table class="tbl"><tr><th>ลักษณะ</th><th>คำ</th><th>กริยา</th></tr>
<tr><td>ลงท้าย -s แต่เป็นเอกพจน์</td><td>news, physics, mathematics, economics, politics (วิชา), athletics, measles, diabetes</td><td>เอกพจน์: <i>Physics <b>is</b> difficult. The news <b>is</b> good.</i></td></tr>
<tr><td>พหูพจน์เสมอ</td><td>police, people, cattle, clothes, scissors, trousers, glasses, jeans</td><td>พหูพจน์: <i>The police <b>are</b>... My glasses <b>are</b>...</i> (a pair of glasses <b>is</b>)</td></tr>
<tr><td>Collective nouns</td><td>team, family, class, government, committee, staff, audience</td><td>มองเป็นกลุ่มเดียว → เอกพจน์ ; BrE ใช้พหูพจน์ได้เมื่อมองเป็นสมาชิกหลายคน: <i>The team <b>is/are</b> playing well.</i></td></tr>
<tr><td>จำนวนเงิน/เวลา/ระยะทาง</td><td>ten dollars, five years, 20 km</td><td>มองเป็นก้อนเดียว → เอกพจน์: <i>Five years <b>is</b> a long time.</i></td></tr>
<tr><td>the + adjective (กลุ่มคน)</td><td>the rich, the poor, the elderly, the young</td><td>พหูพจน์: <i>The elderly <b>need</b> more care.</i></td></tr></table>`,
      quiz: [
        ["Mathematics ______ my favourite subject.", ["is", "are", "were", "have been"], "ชื่อวิชาลงท้าย -s → เอกพจน์"],
        ["The police ______ investigating the case.", ["are", "is", "was", "has been"], "police → พหูพจน์เสมอ"],
        ["Ten kilometres ______ too far to walk.", ["is", "are", "were", "have been"], "ระยะทางมองเป็นก้อนเดียว"],
        ["The elderly ______ more likely to suffer from heart disease.", ["are", "is", "was", "has been"], "the + adj = กลุ่มคน → พหูพจน์"],
        ["My new glasses ______ very expensive.", ["were", "was", "is", "has been"], "glasses → พหูพจน์"],
        ["Diabetes ______ a chronic disease.", ["is", "are", "were", "have been"], "ชื่อโรคลงท้าย -s เป็นเอกพจน์"]
      ] }
  ],

  passive: [
    { id: "form", title: "การสร้าง Passive ทุก Tense", html: `
<p><b>สูตร: กรรมของ active → ประธาน + be (ผันตาม tense) + V3</b></p>
<table class="tbl"><tr><th>Tense</th><th>Passive</th><th>ตัวอย่าง</th></tr>
<tr><td>Present Simple</td><td>am/is/are + V3</td><td>Blood <b>is pumped</b> by the heart.</td></tr>
<tr><td>Present Continuous</td><td>am/is/are <b>being</b> + V3</td><td>The patient <b>is being examined</b>.</td></tr>
<tr><td>Present Perfect</td><td>have/has <b>been</b> + V3</td><td>A cure <b>has been found</b>.</td></tr>
<tr><td>Past Simple</td><td>was/were + V3</td><td>The test <b>was cancelled</b>.</td></tr>
<tr><td>Past Continuous</td><td>was/were <b>being</b> + V3</td><td>The road <b>was being repaired</b>.</td></tr>
<tr><td>Past Perfect</td><td>had <b>been</b> + V3</td><td>The samples <b>had been destroyed</b>.</td></tr>
<tr><td>Future</td><td>will <b>be</b> + V3</td><td>Results <b>will be announced</b> soon.</td></tr>
<tr><td>Modal</td><td>modal + <b>be</b> + V3</td><td>Masks <b>must be worn</b>.</td></tr>
<tr><td>Modal perfect</td><td>modal + <b>have been</b> + V3</td><td>It <b>should have been done</b> earlier.</td></tr>
<tr><td>going to</td><td>am/is/are going to <b>be</b> + V3</td><td>A new hospital <b>is going to be built</b>.</td></tr>
<tr><td>Infinitive / Gerund</td><td>to be + V3 / being + V3</td><td>I want <b>to be chosen</b>. · I hate <b>being ignored</b>.</td></tr></table>
<p class="note">💡 ทำ passive ได้เฉพาะกริยาที่มีกรรม (transitive) — happen, occur, arrive, die, exist, appear, consist of, belong to ทำ passive ไม่ได้</p>`,
      quiz: [
        ["The new vaccine ______ at the moment.", ["is being tested", "is testing", "has tested", "tests"], "กำลังถูกทดสอบ → is being + V3"],
        ["The report ______ by next Monday.", ["will have been finished", "will finish", "has finished", "is finishing"], "by + อนาคต + passive"],
        ["This medicine must ______ in a cool place.", ["be kept", "keep", "kept", "be keep"], "modal + be + V3"],
        ["Which sentence is correct?", ["The earthquake happened at night.", "The earthquake was happened at night.", "The earthquake was happen at night.", "The earthquake has happened at night yesterday."], "happen ไม่มีกรรม → ไม่ทำ passive"],
        ["Nobody likes ______ at.", ["being laughed", "laughing", "be laughed", "to laugh"], "like + being + V3 (passive gerund)"],
        ["By the time we arrived, all the tickets ______.", ["had been sold", "have been sold", "were selling", "had sold"], "ก่อนเหตุการณ์ในอดีต + passive"]
      ] },
    { id: "use-agent", title: "ใช้ Passive เมื่อไร + by-agent", html: `
<h4>ใช้ Passive เมื่อ</h4>
<ul><li>ไม่รู้ว่าใครทำ: <i>My bike <b>was stolen</b>.</i></li>
<li>ผู้กระทำไม่สำคัญ/ชัดเจนอยู่แล้ว: <i>The suspect <b>was arrested</b>.</i> (ตำรวจจับ — ชัดเจน)</li>
<li>งานเขียนวิทยาศาสตร์/ทางการ เน้นกระบวนการ: <i>The solution <b>was heated</b> to 60°C.</i></li>
<li>เน้นสิ่งที่ถูกกระทำ / ต่อเนื่องหัวข้อ: <i>The Mona Lisa is famous. It <b>was painted</b> by Leonardo da Vinci.</i></li></ul>
<h4>by + agent</h4>
<p>ใส่ <b>by</b> เมื่อผู้กระทำเป็นข้อมูลสำคัญ/ใหม่ ; ไม่ใส่ by people, by someone, by them</p>
<p>✓ <i>Penicillin was discovered <b>by Fleming</b>.</i> · ✗ <i>English is spoken <u>by people</u> in many countries.</i></p>
<h4>by vs with</h4>
<p><b>by</b> = ผู้กระทำ · <b>with</b> = เครื่องมือ/วัสดุ — <i>The wound was cleaned <b>by</b> the nurse <b>with</b> alcohol.</i></p>`,
      quiz: [
        ["In a lab report, which is most appropriate?", ["The mixture was heated for 10 minutes.", "I heated the mixture for 10 minutes and I was happy.", "The mixture heated by somebody.", "Someone was heated the mixture."], "งานวิทยาศาสตร์เน้นกระบวนการ → passive"],
        ["The letter was written ______ a black pen.", ["with", "by", "from", "of"], "เครื่องมือ → with"],
        ["Which sentence uses the by-phrase unnecessarily?", ["Rice is grown by people in Thailand.", "Hamlet was written by Shakespeare.", "The bridge was designed by a famous engineer.", "The theory was proposed by Darwin."], "by people ไม่ให้ข้อมูลใหม่"],
        ["The thief ______ last night.", ["was caught", "caught", "has caught", "is catching"], "ผู้ถูกจับ = thief → passive"],
        ["The Eiffel Tower ______ in 1889.", ["was completed", "completed", "has completed", "is completed"], "สิ่งที่ถูกสร้างเสร็จ + ปีอดีต"],
        ["Our school ______ in 1950.", ["was founded", "founded", "was found", "has founded"], "found–founded–founded (ก่อตั้ง) ≠ find–found"]
      ] },
    { id: "two-objects", title: "Passive ของกริยา 2 กรรม & Phrasal verbs", html: `
<h4>กริยาที่มี 2 กรรม (give, send, show, offer, tell, teach, lend)</h4>
<p>Active: <i>They gave <b>the patient</b> <b>a new drug</b>.</i></p>
<ul><li>ใช้คน (indirect object) เป็นประธาน (พบบ่อยกว่า): <i><b>The patient</b> was given a new drug.</i></li>
<li>ใช้สิ่งของเป็นประธาน: <i><b>A new drug</b> was given <b>to</b> the patient.</i> (ต้องมี to/for)</li></ul>
<h4>Phrasal / prepositional verbs</h4>
<p>บุพบทยังอยู่ติดกริยา: <i>They <b>looked after</b> the baby.</i> → <i>The baby <b>was looked after</b>.</i></p>
<p>อื่นๆ: <i>The meeting was <b>put off</b>. · The problem is being <b>dealt with</b>. · She was <b>brought up</b> in Lampang. · The plan was <b>carried out</b>.</i></p>
<h4>Verb + object + infinitive</h4>
<p>make/see/hear + O + V1 (active) → passive ต้องใช้ <b>to</b>: <i>They made him wait. → He <b>was made to wait</b>.</i></p>`,
      quiz: [
        ["The students ______ a lot of homework yesterday.", ["were given", "gave", "were giving", "have given"], "นักเรียนถูกให้การบ้าน"],
        ["The experiment ______ by the research team last month.", ["was carried out", "was carried", "carried out", "was carry out"], "phrasal verb ใน passive คงบุพบทไว้"],
        ["Your complaint is being ______.", ["dealt with", "dealt", "dealing with", "deal with"], "deal with → dealt with"],
        ["He was made ______ the form again.", ["to complete", "complete", "completing", "completed"], "make ใน passive ต้องใช้ to"],
        ["A scholarship was offered ______ the best student.", ["to", "by", "with", "at"], "สิ่งของเป็นประธาน → offered to + คน"],
        ["She ______ by her grandparents in Lampang.", ["was brought up", "brought up", "was bringing up", "was brought"], "bring up = เลี้ยงดู (passive)"]
      ] },
    { id: "impersonal", title: "Impersonal Passive: It is said that / is said to", html: `
<p>ใช้รายงานความเชื่อ/ข้อมูลทั่วไปแบบทางการ กับกริยา <b>say, believe, think, know, report, expect, consider, claim, estimate</b></p>
<table class="tbl"><tr><th>แบบ</th><th>ตัวอย่าง</th></tr>
<tr><td>1) It + be + V3 + that...</td><td><i><b>It is believed that</b> the disease spreads through water.</i></td></tr>
<tr><td>2) Subject + be + V3 + <b>to V1</b> (เวลาเดียวกัน)</td><td><i>The disease <b>is believed to spread</b> through water.</i></td></tr>
<tr><td>3) Subject + be + V3 + <b>to have V3</b> (เกิดก่อน)</td><td><i>The fire <b>is thought to have started</b> in the kitchen.</i></td></tr>
<tr><td>4) Subject + be + V3 + <b>to be V-ing</b> (กำลังเกิด)</td><td><i>The minister <b>is reported to be staying</b> in Paris.</i></td></tr></table>
<p class="note">💡 ดูเวลาของ "เหตุการณ์" เทียบกับ "การพูด/เชื่อ": เหตุการณ์เกิดก่อน → <b>to have + V3</b></p>`,
      quiz: [
        ["______ that the new drug will be available next year.", ["It is expected", "It expects", "It is expecting", "They are expected"], "It + be + V3 + that"],
        ["He is said ______ a millionaire. (ตอนนี้)", ["to be", "being", "to have been being", "be"], "เวลาเดียวกัน → to V1"],
        ["The painting is believed ______ in the 16th century.", ["to have been painted", "to paint", "to be painting", "painting"], "เกิดก่อน + passive → to have been V3"],
        ["The fire is thought ______ in the kitchen last night.", ["to have started", "to start", "starting", "to be started now"], "เกิดก่อนการคาด → to have V3"],
        ["The president ______ to be visiting Thailand next week.", ["is reported", "reports", "reported", "is reporting"], "Subject + is reported + to be V-ing"],
        ["It ______ that about 1% of people have this condition.", ["is estimated", "estimates", "is estimating", "estimated by"], "It is estimated that"]
      ] },
    { id: "causative", title: "Causative: have / get something done", html: `
<p>ใช้เมื่อ <b>ให้คนอื่นทำให้</b> (มักเป็นบริการ)</p>
<table class="tbl"><tr><th>โครงสร้าง</th><th>ตัวอย่าง</th></tr>
<tr><td><b>have + object + V3</b></td><td><i>I <b>had my hair cut</b>.</i> (ไปให้ช่างตัด)</td></tr>
<tr><td><b>get + object + V3</b> (ไม่ทางการ)</td><td><i>I need to <b>get my eyes tested</b>.</i></td></tr>
<tr><td>have + <b>person</b> + V1</td><td><i>The doctor <b>had the nurse take</b> my blood.</i></td></tr>
<tr><td>get + <b>person</b> + <b>to</b> V1</td><td><i>I <b>got my brother to help</b> me.</i></td></tr></table>
<p>ใช้กับเหตุการณ์ไม่พึงประสงค์ก็ได้: <i>She <b>had her phone stolen</b>.</i> (โดนขโมยโทรศัพท์)</p>
<p class="note">💡 เทียบ: <i>I cut my hair.</i> = ตัดเอง · <i>I had my hair cut.</i> = ให้คนอื่นตัด</p>`,
      quiz: [
        ["I'm going to have my blood pressure ______ tomorrow.", ["checked", "check", "checking", "to check"], "have + object + V3"],
        ["She got her brother ______ the computer.", ["to fix", "fix", "fixed", "fixing"], "get + person + to V"],
        ["The teacher had the students ______ the essay again.", ["write", "to write", "written", "writing"], "have + person + V1"],
        ["\"Did you paint the house yourself?\" \"No, we ______.\"", ["had it painted", "painted it", "had painted it", "have it paint"], "ให้คนอื่นทำ → had it painted"],
        ["He had his wallet ______ on the bus.", ["stolen", "steal", "stole", "to steal"], "เหตุการณ์ไม่พึงประสงค์: have + O + V3"],
        ["You should get your eyes ______.", ["tested", "test", "to test", "testing"], "get + object + V3"]
      ] }
  ]
});
