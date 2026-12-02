/* Listening — scripts are read aloud by the device's text-to-speech voices.
   Each line: [speaker, text]. Speaker "A" and "B" get different voices when available. */

window.LISTENING = [
  {
    id: "appointment", title: "Booking a Doctor's Appointment", level: "B1", skill: "Listening for details", type: "Conversation",
    lines: [
      ["A", "Good morning, Riverside Clinic. How can I help you?"],
      ["B", "Hi, I'd like to make an appointment to see a doctor, please. I've had a bad cough for about a week."],
      ["A", "Of course. Have you been to our clinic before?"],
      ["B", "Yes, I have. My name is Nina Park."],
      ["A", "Thank you, Ms Park. Dr Evans is available tomorrow at ten fifteen, or on Thursday at three thirty."],
      ["B", "Tomorrow morning is difficult because I have an exam. Thursday afternoon is fine."],
      ["A", "Great. So that's Thursday at three thirty with Dr Evans. Please arrive ten minutes early, and bring a list of any medicine you are taking."],
      ["B", "Okay, thank you very much."]
    ],
    qs: [
      { q: "Why does the woman want to see a doctor?", o: ["She has a headache.", "She has had a cough for about a week.", "She needs a vaccination.", "She hurt her leg."], a: 1, e: "\"I've had a bad cough for about a week.\"" },
      { q: "When is her appointment?", o: ["Tomorrow at 10:15", "Thursday at 3:30", "Thursday at 10:15", "Tomorrow at 3:30"], a: 1, e: "\"So that's Thursday at three thirty\"" },
      { q: "Why can't she go tomorrow morning?", o: ["She has to work.", "She has an exam.", "The clinic is closed.", "She is travelling."], a: 1, e: "\"I have an exam.\"" },
      { q: "What should she bring?", o: ["Her ID card", "A list of medicine she is taking", "Her exam results", "Money for the doctor"], a: 1, e: "\"bring a list of any medicine you are taking\"" }
    ]
  },
  {
    id: "directions", title: "Asking for Directions in a Hospital", level: "B1", skill: "Following directions", type: "Conversation",
    lines: [
      ["A", "Excuse me, could you tell me how to get to the X-ray department?"],
      ["B", "Sure. Go straight down this corridor until you reach the lifts. Take the lift to the second floor."],
      ["A", "The second floor. Okay."],
      ["B", "When you come out of the lift, turn left. Walk past the pharmacy, and the X-ray department is on your right, opposite the café."],
      ["A", "So, left out of the lift, past the pharmacy, and it's on the right, opposite the café."],
      ["B", "Exactly. If you get lost, just ask at the information desk next to the lifts."],
      ["A", "Thanks so much for your help."]
    ],
    qs: [
      { q: "Which floor is the X-ray department on?", o: ["Ground floor", "First floor", "Second floor", "Third floor"], a: 2, e: "\"Take the lift to the second floor.\"" },
      { q: "Which way should he turn after leaving the lift?", o: ["Right", "Left", "Straight on", "Back"], a: 1, e: "\"turn left\"" },
      { q: "What is opposite the X-ray department?", o: ["The pharmacy", "The lifts", "The café", "The information desk"], a: 2, e: "\"opposite the café\"" },
      { q: "Where is the information desk?", o: ["Next to the lifts", "Next to the café", "On the second floor", "Opposite the pharmacy"], a: 0, e: "\"at the information desk next to the lifts\"" }
    ]
  },
  {
    id: "announcement", title: "Train Station Announcement", level: "B1", skill: "Specific information", type: "Announcement",
    lines: [
      ["A", "Attention please. This is an announcement for passengers travelling to Chiang Mai. The eight forty-five train to Chiang Mai will now depart from platform six instead of platform four. This train is running approximately twenty minutes late due to a technical problem. Passengers are reminded that food and drinks can be purchased in carriage three. We apologise for any inconvenience this may cause."]
    ],
    qs: [
      { q: "Which platform will the train now leave from?", o: ["Platform 3", "Platform 4", "Platform 6", "Platform 8"], a: 2, e: "\"depart from platform six instead of platform four\"" },
      { q: "How late is the train?", o: ["About 10 minutes", "About 20 minutes", "About 45 minutes", "It is on time"], a: 1, e: "\"approximately twenty minutes late\"" },
      { q: "Why is the train late?", o: ["Bad weather", "A technical problem", "Too many passengers", "An accident"], a: 1, e: "\"due to a technical problem\"" },
      { q: "Where can passengers buy food?", o: ["Platform 6", "Carriage 3", "Carriage 8", "The ticket office"], a: 1, e: "\"in carriage three\"" }
    ]
  },
  {
    id: "project", title: "Planning a Science Project", level: "B2", skill: "Speaker's attitude & opinion", type: "Conversation",
    lines: [
      ["A", "So, for our biology project, I was thinking we could test whether music affects how quickly plants grow."],
      ["B", "Hmm, it's an interesting idea, but I'm not sure it's practical. We only have three weeks, and plants grow quite slowly."],
      ["A", "That's true. What if we used fast-growing seeds, like mung beans? They sprout in just a couple of days."],
      ["B", "Oh, that could work. But we'd need to control the other variables carefully — the same amount of water, light and temperature for every group."],
      ["A", "Definitely. We could keep all the pots in the same room and only change the music."],
      ["B", "But then the plants without music would hear the music too, wouldn't they?"],
      ["A", "Good point. Maybe we could put the control group in the room next door, with the same lamp and temperature."],
      ["B", "Alright, I'm convinced. Let's write up the method tonight and show it to the teacher tomorrow."]
    ],
    qs: [
      { q: "What is the woman's first reaction to the idea?", o: ["She is enthusiastic.", "She is doubtful about whether it is practical.", "She thinks it is boring.", "She has done it before."], a: 1, e: "\"I'm not sure it's practical\"" },
      { q: "Why does the man suggest using mung beans?", o: ["They are cheap.", "They grow quickly.", "They like music.", "The teacher recommended them."], a: 1, e: "\"They sprout in just a couple of days.\"" },
      { q: "What problem does the woman notice about keeping all the pots in one room?", o: ["The room is too cold.", "The control group would also hear the music.", "There isn't enough light.", "It is too expensive."], a: 1, e: "\"the plants without music would hear the music too\"" },
      { q: "How does the woman feel at the end?", o: ["Still doubtful", "Convinced", "Angry", "Confused"], a: 1, e: "\"Alright, I'm convinced.\"" }
    ]
  },
  {
    id: "vaccines", title: "Mini-Lecture: How Vaccines Work", level: "B2", skill: "Listening for main ideas", type: "Short lecture",
    lines: [
      ["A", "Today I'd like to explain, in simple terms, how vaccines protect us. Our immune system is the body's defence against germs such as bacteria and viruses. When a new germ enters the body, the immune system needs time to recognise it and produce antibodies to fight it. During that time, we can become ill."],
      ["A", "A vaccine works by giving the immune system a safe preview of the germ. Depending on the vaccine, this might be a weakened or inactivated form of the germ, a small piece of it, or instructions that help our cells make a harmless piece of it. The immune system responds by making antibodies and, importantly, memory cells."],
      ["A", "These memory cells remain in the body. If the real germ appears later, the immune system recognises it quickly and can respond before we become seriously ill. Finally, when enough people in a community are vaccinated, it becomes harder for a disease to spread. This also helps to protect people who cannot be vaccinated, such as very young babies."]
    ],
    qs: [
      { q: "What is the main purpose of the talk?", o: ["To persuade people to become doctors", "To explain how vaccines protect the body", "To describe the history of medicine", "To compare bacteria and viruses"], a: 1, e: "\"I'd like to explain... how vaccines protect us\"" },
      { q: "According to the speaker, what does a vaccine give the immune system?", o: ["A safe preview of the germ", "A strong dose of the disease", "Extra blood cells", "Vitamins"], a: 0, e: "\"a safe preview of the germ\"" },
      { q: "What is the role of memory cells?", o: ["They make us feel tired.", "They help the immune system recognise the germ quickly later.", "They destroy vaccines.", "They carry oxygen."], a: 1, e: "\"the immune system recognises it quickly\"" },
      { q: "Why does vaccinating many people help those who cannot be vaccinated?", o: ["It makes the disease harder to spread.", "It makes vaccines cheaper.", "Babies receive antibodies through the air.", "It kills all viruses permanently."], a: 0, e: "\"it becomes harder for a disease to spread. This also helps to protect people who cannot be vaccinated\"" }
    ]
  }
];

/* Dictation: listen and type the sentence exactly. */
window.DICTATION = [
  "The patient was given antibiotics to treat the infection.",
  "Regular exercise can reduce the risk of heart disease.",
  "Please arrive ten minutes before your appointment.",
  "The results of the experiment were published last year.",
  "Scientists believe that sleep plays a crucial role in memory.",
  "Could you tell me where the nearest pharmacy is?",
  "Although the test was difficult, most students passed.",
  "Healthy eating habits should be developed in childhood.",
  "The vaccine is now being tested in clinical trials.",
  "I would have called you if I had known you were ill.",
  "There is strong evidence that smoking causes lung cancer.",
  "Students who apply early will receive a discount."
];
