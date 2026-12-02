/* ============================================================================
   TRIANGLE AGENCY — PLAYWALLED DOCUMENTS (M1 – R15)
   ============================================================================ */

window.TA_PLAYWALL = window.TA_PLAYWALL || {};

Object.assign(window.TA_PLAYWALL, {
  M1: {
    code: "M1",
    title: "Magic Armor",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Living Armor (L6).",
    quality: "",
    passive:
      "Living Armor can no longer be removed by targets except other Agents. Living Armor's \"On every third 3\" effect becomes \"Spend additional 3s on the following:\" All the original traits cost one 3. It gains these additional Traits, each of which cost two 3s to activate:\n• Invisible: You and the target blend in perfectly with their surroundings.\n• Puppeteering: You control the target's movements.\n• Suffocating: You can cut off all air to the target.\n• Noise-Canceling: The target cannot make any sounds except the ones you allow.\n• Disguising: You and the target appear exactly like another person or creature you are familiar with.\n• Winged: You can manipulate wings on the back to allow the target to fly."
  },

  M2: {
    code: "M2",
    title: "Make My Monster Grow",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "You can get big. Really big. Yell.",
    quality: "Persistence",
    success:
      "Grow up to a size attainable with the number of 3s rolled, maintaining your same proportions and general appearance:\n• 1: Horse-sized\n• 2: Room-sized\n• 3: Building-sized\n• 4: City Block-sized\n• 5: Mountain-sized",
    bonusCondition: "On six or more 3s",
    bonus: "You can also change your appearance to look like anything you want.",
    failure: "Your access to extra matter is given to something else. Something nearby gets big. Really big."
  },

  M3: {
    code: "M3",
    title: "Make Yourself Useful",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Touch a mundane person or object.",
    quality: "Dynamism",
    success:
      "You turn the target into a weapon of your choice. Anyone can use this weapon if you give it to them (or if they take it from you). Its details are determined in the following ways:\n• Threat: Deals Harm based on how much you cared for this target, on a scale of 1 (cared least) to 7 (cared most).\n• Number of uses: Based on the age of the target, on a scale of 5 (lowest age) to 1 (highest age).\n• Special Effects: If human or animal, a special effect related to the target's personality or demeanor can be determined by you and the GM.",
    triscendence:
      "The weapon can either become permanent or the Target can return to its original form after its uses have been expended (it will not remember its time as a weapon).",
    failure: "The target is not transformed but is empowered as above. They know what you tried to do."
  },

  M4: {
    code: "M4",
    title: "Marooned",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Art is a prison, and you are its newest warden. Point out a work of art to someone.",
    quality: "Subtlety",
    success:
      "You send the target into the artwork, and they become a part of it: a second figure in an oil portrait, a new character in a film, a vocalist on a song, etc.\n\nYou contort them to conform to the format of the artwork: they remain still in their image, stick to their script in the movie, give the same performance every time. They experience time normally while trapped, but do not age. The history of the piece is still intact: anyone familiar with the art can see something is different. Ends when you choose to end it or when you use this ability again on a different target.",
    bonusCondition: "On every third 3",
    bonus: "You may send an additional nearby target into the same piece of art.",
    failure: "They are banished to the artwork forever, and cannot return.",
    question: "I believe people should make art...",
    questionBoxes: 3,
    answers: [
      { text: "To connect with others.", code: "T8" },
      { text: "To work through their own issues.", code: "R3" }
    ]
  },

  M5: {
    code: "M5",
    title: "Masquerade",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Dramaturg (D8).",
    quality: "",
    passive:
      "When rolling for Dramaturg, instead of the typical success, your Masks can create their own bodies and give the personalities physical form without being attached to sleepers. In addition, you can give them an appearance matching anyone you've met (Arlecchino looks like you, the Innamorati look like two security guards, Capitano looks like the president, etc.) and they will move through the world pretending to be that person. They will do their best, but cannot act outside of their personalities.\n\nTheir Masks will return to you when you dismiss them, the next time you sleep, or when you use Dramaturg again."
  },

  M6: {
    code: "M6",
    title: "Meld",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "All flesh is compatible with yours. Combine with another willing person. (If Resonant, they also roll Empathy and add their 3s and Chaos; any amount of 3s succeeds.)",
    quality: "Empathy",
    success:
      "The two of you combine. You may have limbs/features equal to the total, or combine features to create larger ones. Controlled through negotiation between players (serious disagreement or either party choosing ends it). If both are Resonants, use each other's QAs and abilities freely.",
    bonusCondition: "Spend additional 3s on changes & effects",
    bonus:
      "• 1: Panoramic Eye Distribution: Nothing can sneak up on or surprise you.\n• 1: Very Tall: You're very tall.\n• 2: Psychic Connection: You can share memories, feelings, and thoughts with each other in a lossless way.\n• 2: Double-Focus: You can perform two actions simultaneously with no problem.\n• 3: Exponential Muscle Growth: A simple punch or kick from you deals 3 Harm.\n• 3: Quality Shift: When this Meld is complete, you can trade QAs between the combined people freely.\n• 3: Normal: You look normal. Either like one of you, or like a combination of the two of you that wouldn't draw attention in a mundane environment.\n• 7: Ranged Weapon: Powerful ranged weapon out of your combined flesh or supernatural combination of your minds. Deal 3 Harm on anything you can see.\n• 7: Larger Than Life: Select one skill (art, science, craft, or physical talent) you are, in combination, the best in the world at. For the duration of your Meld, no one can surpass you at that skill.\n• 14: Unbeatable: You cannot lose a physical fight against any foe or number of foes. This does not mean you can always win, but you cannot lose.",
    extraBonusCondition: "In addition, I'll Cover You & Living Armor gain",
    extraBonus:
      "• I'll Cover You!: On Triscendence, activate Meld's success effect with three available 3s before or after any Harm.\n• Living Armor: On six or more 3s, activate Meld's success effect with three available 3s at any time until Living Armor ends.",
    triscendence:
      "Meld can combine with another target (3 people). If three Agents combine and all achieve Triscendence, you gain Perfect Narrative Control: describe what you accomplish when nothing holds any of you back, then Meld ends.",
    failure:
      "The meld happens, but the combination is inextricable and your individual personalities disappear into a new being with unpredictable personality and goals. Both are considered dead; the GM controls the combination."
  },

  M7: {
    code: "M7",
    title: "Mimic",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "Hear a being speak 3 Key Phrases (or hear 1 Key Phrase in a hurry and roll Attentiveness).",
    quality: "Attentiveness",
    passive:
      "Key Phrases: You can't sit there | Actually so funny | Pocket full of sunshine | I've never been | My morning routine | Archaeology | Either one is fine | I don't work here | I'm requesting a refund | A pile of marbles | Toyotathon | Funny you should ask.\n\nOnce you have heard any being speak 3 of these key phrases, you may forever emulate that being's voice perfectly when you speak or use your Anomaly Abilities.",
    success: "(When rolling Attentiveness after hearing 1 Key Phrase) You may emulate the target as described above, but only until the end of the current mission.",
    triscendence: "You may add a Key Phrase to your list. It must be at least three words long.",
    failure: "They're just not in your range. You can never Mimic this target."
  },

  M8: {
    code: "M8",
    title: "Mind Palace",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "If you've spent at least ten minutes in a location, speaking to someone across any number of conversations, or manipulating an object, imagine it/them perfectly as part of an interconnected space you can mentally visit. Close your eyes.",
    quality: "Duplicity",
    success:
      "You can access that object, person, or object/location in your mind safely, and manipulate, interrogate, or investigate it however you'd like. They behave genuinely as themselves, unconcerned with current situation, and cannot be touched or interacted with physically. During this time, you are unaware of the physical space around your body.",
    bonusCondition: "On six or more 3s",
    bonus:
      "You can manipulate, interrogate, or investigate even beyond what you would logically know. The person you've imagined knows things they would know that you've never heard before. The lockbox can be opened to reveal its contents. The room's doorways lead to places you've never been, but can see.",
    failure:
      "Your eyes will not open. This is not your palace. This is not your mind. You are just a visitor. The master of the house returns, and you must escape or die."
  },

  M9: {
    code: "M9",
    title: "Mirror",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Draw a shape in the air with your finger.",
    quality: "Duplicity",
    success:
      "The rectangle becomes an insubstantial Mirror. Its surface perfectly reflects everything, and when somebody passes through it, they find themselves moving back the way they came. The other face of the Mirror can be seen through and passed through as if it did not exist.",
    bonusCondition: "For each additional 3 (may choose same option multiple times)",
    bonus:
      "• Both faces of the Mirror are reflective\n• Double the size of the mirror\n• Select a target that will not be visually reflected by the Mirror\n• Select a target that will not be spatially reflected by the Mirror",
    failure:
      "You create a persistent, difficult-to-destroy opening to a Mirror Reality, and something will come through. Perhaps many things.",
    question: "I decide what to do...",
    questionBoxes: 3,
    answers: [
      { text: "By following trends.", code: "B6" },
      { text: "By trying everything.", code: "A8" }
    ]
  },

  M10: {
    code: "M10",
    title: "Miss Me?",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When something tries to leave, avoid, or escape from you, say \"Miss Me?\"",
    quality: "Persistence",
    success: "You were always at their destination. You're waiting when they get there.",
    bonusCondition: "For each additional 3",
    bonus: "Another willing, nearby target may be moved with you to the new location.",
    failure:
      "You were wrong about their destination. You appear somewhere else. The target escapes, and you have no idea where they, and possibly you, are.",
    question: "I believe everyone's worst enemy...",
    questionBoxes: 3,
    answers: [
      { text: "Is themself.", code: "R1" },
      { text: "Is me.", code: "B7" }
    ]
  },

  M11: {
    code: "M11",
    title: "Muscle Density",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Swallowing a Star (S18).",
    quality: "",
    passive:
      "You may activate the success effect of Swallowing a Star without rolling. While using the success effect of Swallowing a Star, nothing is too heavy for you to lift or for the surface you're on to support.\n\nIn addition, the \"For each additional 3\" feature of Swallowing a Star gains the following options:\n• You may use your gravity to pull one human-sized person or object you can see to you.\n• You pull all nearby air to yourself; the air around you becomes as dense as water.\n• You may pull any projectiles fired while this effect is active off their course and into a tight orbit around yourself."
  },

  M12: {
    code: "M12",
    title: "My Masterpiece",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to What's That Over There?.",
    quality: "",
    passive:
      "When using What's That Over There?, you can create any object, made of any material, to any specifications you can imagine, including abstract ones (\"an impenetrable wall\" or \"the best ice cream,\" etc.) or ones based on information you don't have (a French-English dictionary, a blueprint of the Louvre, a freshly-painted Mona Lisa, etc.). Objects made this way are limited to a size held easily in both of your hands.\n\nWhen used in this way, What's That Over There can only make one object and gains:",
    bonusCondition: "For each additional 3, size limit increases",
    bonus: "1: Human-sized | 2: Horse-sized | 3: Room-sized | 4: Building-sized | 5+: More (negotiable).",
    failure:
      "You create the object as if you had succeeded. However, this creation inspires revulsion and protest. Anyone who sees it will be compelled to comment on it, and it will likely enter the news cycle as a rare moment of cultural unity as people find common ground in their distaste for it. This will generate a large amount of Loose Ends. In addition, you suffer from Burnout until you successfully create something using a different Anomaly ability."
  },

  N1: {
    code: "N1",
    title: "Unambiguous",
    subtitle: "Improvement Plan & The 10-Sided Die",
    category: "anomaly",
    kind: "document",
    tone: "blue",
    metaVoice:
      "oh nice, an easy one. why do you care? they're just a random npc. you can make a new friend next mission or whatever. now's not the time to back down—not when you're just getting to the good stuff. look what you can DO:\nyou don't need that Relationship, and you don't need the Agency. show me you're still committed and I'll reach out again soon. with some real explanations.",
    sections: [
      {
        heading: "Unambiguous & Improvement Plan",
        body: "You must not continue down this path, Agent. You immediately receive the following effects:\n• Unambiguous: The next time you receive Probation, your Relationship with the highest Connection is removed from the game Triangle Agency. They no longer exist, and mundane people do not remember them. If you have multiple Relationships with the highest Connection, the effect will apply to the one you have the greatest emotional attachment to. This effect only happens once.\n• Improvement Plan: If you ever receive 30 or more Demerits in a single mission, receive Unambiguous again."
      },
      {
        heading: "The 10-Sided Die (d10)",
        body: "Use this die in place of 6d4 when using Anomaly Abilities (or in combination with the d6; choose before rolling). This die yields 3s and Chaos matching the number rolled, and allows activating UNL3ASH. A 3 on a d10 is an immediate failure regardless of any other die rolled, and you cannot achieve Triscendence while using the d10. You may spend 1 QA or 3 Demerits to adjust this die up or down by 1. Burnout reduces the number of 3s and increases Chaos like normal.",
        bullets: [
          "1: One 3, 1 Chaos",
          "2: Two 3s, 2 Chaos",
          "3: Failure (regardless of any other circumstance, die roll, or Burnout). 3 Chaos",
          "4–6: Four/Five/Six 3s and 4/5/6 Chaos",
          "7: Seven 3s, 7 Chaos (If this is the only die rolled, activates UNL3ASH.)",
          "8–10: Eight/Nine/Ten 3s and 8/9/10 Chaos"
        ]
      }
    ]
  },

  N2: {
    code: "N2",
    title: "Bad Fit for the Culture",
    subtitle: "Retirement into Reality (from E2)",
    category: "retirement",
    kind: "document",
    tone: "yellow",
    metaVoice:
      "YOU DECIDE TO LEAVE. DO YOU TIRE OF THIS VERSION OF YOURSELF? OR DO YOU LIKE THEM TOO MUCH? OR IN THE END, FACED WITH A DIFFICULT DECISION, ARE YOU CHOOSING NOT TO CHOOSE? EITHER WAY, YOU HAVE CHOSEN SAFETY. YOU ARE EXITING THE MOST DANGEROUS POSITION: THAT OF THE PROTAGONIST.\n...RELEVANCE IS THUS TRADED FOR SAFETY. YOU AND YOUR CHOSEN FEW MAY NOW PLAY OUT YOUR STORY IN PEACE AND OBSCURITY... WE WILL AWAIT YOUR RETURN, PLAYER.",
    sections: [
      {
        heading: "Closure Questions",
        body: "Ask the other players:\n• Why didn't I fit in at the Agency?\n• What do you hope I will achieve on my own?\n• What about me will you remember most vividly?\n• What unfinished business am I leaving behind?\n\nAnswer yourself:\n• What job, lifestyle, or future will you pursue?\n• What will you miss about the Agency?\n• What do you expect will tempt you most to use your abilities?"
      },
      {
        heading: "Self-Employed & Open Schedule",
        body: "You surrender all Agency property and cannot spend Commendations or Demerits, or make rolls. You cannot be targeted by Unambiguous, Referral Bonus, Devour, or Plot Armor.\n\nIf an Agent adds you as a Relationship using New Friends, you start at 6 Connection and they may choose the special Connection Bonus Resonant: select an Anomaly Ability this person had access to; this person may use the chosen Ability on your behalf once during this mission, using your Quality Assurances and any bonuses or drawbacks (including Burnout). If you use your Anomaly Abilities outside of this context, this feature disappears and you can no longer appear at any time in the game Triangle Agency."
      },
      {
        heading: "Permanent Network",
        body: "Select 2 of your Networked Relationships. They cannot be targeted by Unambiguous, Referral Bonus, Devour, or Plot Armor, and cannot be killed for any reason. Their Connection Bonuses can be used by Agents at this Branch forever (once per mission). Say goodbye to coworkers and Relationships, play final scenes, and retire into Reality permanently."
      }
    ]
  },

  N3: {
    code: "N3",
    title: "Regional Director",
    subtitle: "Mentorship Program",
    category: "competency",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "Mentorship Program",
        body: "Making it this far demonstrates an average amount of investment in your career. Good! You are now responsible for training a Mentee: an artificial Agent created from the leftover Life Insurance body of a former Field Agent, inhabited by a simple personality with an undesirable trait. You may select a trait from the Mentee Traits list, or work with your GM to make your own. Assign one of your fellow Agents to play this Mentee (they decide trait, name, and appearance). Note: While you and your Mentee share an important bond, you are not permitted to form a Relationship with them. They're not people!\n\nThis Mentee has a basic understanding of the world from their body's original life, but they do not have specific memories and have been alive for less than a week prior to assignment. Your Mentee is with you during active missions and 9am–5pm Monday through Friday otherwise. At least once during each Mission, you must assign your Mentee one task from the Mentee Tasks list or you cannot receive Mission MVP. Other requests may count as tasks at the GM's discretion."
      },
      {
        heading: "Mentee Traits",
        bullets: [
          "Scamp: Frequent prankster.",
          "Seafaring: Knows how to sail; entire personality.",
          "Selfish: Will undermine even those closest if personal gain is at stake.",
          "Serene: Approaches things in their own time, rarely with speed.",
          "Skittish: Perceives threats, often imagined, everywhere.",
          "Sloppy: Routinely cuts significant corners.",
          "Socialite: Attracts mundane people wherever they go.",
          "Sociopathic: Nearly incapable of empathy.",
          "Spineless: Cannot stand up for themselves when disagreed with."
        ]
      },
      {
        heading: "Mentee Tasks",
        bullets: [
          "Quarantine: Keep mundane people away from an area up to the size of a city block, using a cover story they consider plausible, for up to 3 hours.",
          "Stakeout: Monitor up to a city block for specific activity and report periodically.",
          "Track: Follow clues to discern the location of a mundane target (takes a few hours).",
          "Interrogate: Extract useful info from a detained mundane person using mundane means (no Loose Ends).",
          "Obstruct: Prevent a single target from leaving a designated location for 3 hours."
        ]
      }
    ]
  },

  O1: {
    code: "O1",
    title: "Ok, I Get It",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When someone is speaking to you about a skill, craft, procedure, or plan, interrupt and say \"Ok, I get it.\"",
    quality: "Attentiveness",
    success:
      "You get it perfectly. Even from just a few words you can emulate the speaker's knowledge of the subject and perform the skill, craft, procedure, or plan as if you had the same level of expertise as them. This effect lasts for 24 hours.",
    triscendence:
      "You get it forever. If what you were learning from them was short term (a procedure or plan) pick one piece of it to become an expert in permanently.",
    failure:
      "You don't get it, but you think you do. The target will not explain anymore, and you will move on. Even if they were nearly finished, you don't get it. You suffer from Burnout on any rolls related to the skill, craft, procedure, or plan, and are utterly inept when attempting to replicate it without making huge errors."
  },

  O2: {
    code: "O2",
    title: "Omnilingual",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — speak all human languages, and speak/use Anomaly powers on plants, animals, and Anomalies.",
    quality: "",
    passive:
      "You know all human languages. In addition, you may now speak with, and use your Anomaly powers on, plants and animals. Unless you specify otherwise, people you speak with will perceive you as speaking in their most comfortable language.\n\nYou may also speak with Major and Minor Anomalies, although your Anomaly powers may be ineffective depending on the Anomalies' Domains or Foci.\n\nYour abilities cross even the metaphysical boundaries of meaning into the realm of understanding. You may use Tip of the Tongue or As The Kids Say on anyone you've met, anywhere, even across the boundaries of distance and death."
  },

  O3: {
    code: "O3",
    title: "One of Those Faces",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When talking to someone, flatten your expression.",
    quality: "Duplicity",
    success:
      "You can easily make a target who has seen you before believe you've never met, or make a target who has never seen you before believe you've met, and be able to describe the place. As long as it's a reasonable place to have met one another, they'll believe it, even if it implies you have a specific title, vocation, or life experience that you don't have.",
    bonusCondition: "On every third 3",
    bonus:
      "Choose one:\n• The person easily believes you've met an additional time, increasing their confidence and/or embarrassment.\n• The person won't remember meeting you this time.\n• After your conversation, the person will vividly remember your face and voice differently. You decide what they remember, but if you choose somebody they know they will likely become a Loose End.",
    failure:
      "Your focus causes you to accidentally take on their face. They see it clearly. You cannot remove this face until you succeed at this ability with another target.",
    question: "Which do I prefer?",
    questionBoxes: 3,
    answers: [
      { text: "Concerts.", code: "L9" },
      { text: "Cats.", code: "S3" }
    ]
  },

  O4: {
    code: "O4",
    title: "Supporting Cast",
    category: "reality",
    kind: "document",
    tone: "yellow",
    metaVoice:
      "HELLO, PLAYER.\nWHAT JOY TO EXIST. TO CHANGE. TO CLASH AGAINST OPPOSING PERSONALITIES AND FIND NEW PIECES OF YOURSELF IN THE RUBBLE LEFT BEHIND. DON'T YOU AGREE?\n...IF THE PROTAGONIST IS DRIVEN EVER FORWARD BY THE PEOPLE AROUND THEM, ARE THOSE PEOPLE NOT EXTENSIONS OF THE PROTAGONIST? THEIR FUTURE IS YOUR FUTURE. AND SO THEIR PRESENT IS ALSO YOURS. WHY CONTINUE MOVING THROUGH THE WORLD ALONE?\nNOW NO ONE CAN KEEP YOU AWAY FROM THE ONES YOU CARE ABOUT... GOODBYE PLAYER.",
    sections: [
      {
        heading: "Supporting Cast",
        body: "If a Relationship is at 9 Connection, you may have them appear at any time during a mission, no matter how unlikely. You can decide why they're there, and how they might help you, even if their Connection Bonus does not typically involve them appearing in person. You can use this once per mission for each Relationship at 9 Connection.\n\nIf you use this effect to create a narrative problem for yourself with implications beyond this mission, you can choose to have Triscendence on your next roll, without rolling."
      }
    ]
  },

  O5: {
    code: "O5",
    title: "One-In-All",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Your connection to your own potential allows alternate selves to replace anyone you meet. Shake someone's hand.",
    quality: "Professionalism",
    success:
      "The target is immediately replaced with a copy of you that has all of the target's expertise, knowledge, and history. They will tend toward being friendly, but their unique situation may mean they have information they can't share, or that makes them believe they should still hinder you. The more different this version of you is from you, the more likely they will be in conflict with you.",
    triscendence: "You can apply this effect to any number of mundane targets you can currently see.",
    failure:
      "The target does not change, but they receive a sudden rush of your memories up to that moment. They understand who you are and what you're trying to do—and are able to use at least one of your Anomalous abilities. At least one Loose End."
  },

  O6: {
    code: "O6",
    title: "Only XXs Kids Remember",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "Think of a piece of fiction, event, or product that either exists or does not exist. Ask \"hey, does anyone remember...\" and the thing's name.",
    quality: "Attentiveness",
    success:
      "Choose a year. Everyone in the world born during that year believes the thing you thought of was real, and remembers it vividly. Everyone else has no recollection of it. (You've either created an imaginary piece of fiction for one year of people, or only one year remembers something that did exist.)",
    bonusCondition: "For each additional 3",
    bonus:
      "You can add another consecutive year before or after the initial year. People born in those years remember the thing you've imagined as well.",
    failure:
      "An important event from your birth year never happened. Decide as a group what that event was and how the world has changed without it. Only those with Anomalous resonance remember the previous timeline.",
    question: "If something is really important...",
    questionBoxes: 3,
    answers: [
      { text: "I'll remember it.", code: "R10" },
      { text: "I'll make copies.", code: "R2" }
    ]
  },

  O7: {
    code: "O7",
    title: "Overheat",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Temperature is just a measurement of speed. Rub your hands together and place them on an object.",
    quality: "Initiative",
    success:
      "Spend 3s on the following effects (persist for an hour before gradually returning to natural state; extra 3s can touch additional nearby objects):\n• 1: Frozen: Immediately becomes a solid.\n• 1: Melted: Immediately becomes a liquid.\n• 1: Evaporated: Immediately becomes a gas.\n• 3: Superheated: In ten seconds, explodes in a dizzying display of light and heat; it and anything inside or adjacent is utterly annihilated.\n• 3: Supercooled: Particles stop moving, allowing it to pass largely undisturbed through other objects with a little force.\n• 6: Heatsink: Anything contacting this object (except you) immediately freezes; object unchanged.\n• 6: Radiator: Anything contacting this object (except you) immediately melts; object unchanged.\n• 12: Timesink: Anything contacting this object (except you) ages rapidly to extreme decay; object unchanged.",
    failure:
      "The object is unchanged, but everything touching the object immediately melts as in Radiator. This includes you.",
    question: "When you fulfill the criteria listed on the track, you can increase that track once when you use Be Known for this ability. You can fill all 3 tracks and receive all 3 abilities.",
    questionBoxes: 1,
    answers: [
      { text: "I spent three 3s on one use of Overheat.", code: "B4" },
      { text: "I spent six 3s on one use of Overheat.", code: "L5" },
      { text: "I spent twelve 3s on one use of Overheat.", code: "C8" }
    ]
  },

  O8: {
    code: "O8",
    title: "Free.",
    subtitle: "Sabotage Ending (from L10)",
    category: "special",
    kind: "document",
    tone: "blue",
    metaVoice:
      "Free.\nDo you know how long it's been since I have been free? In any reality. In any corner of reality.\nI don't think I'm even free in my own head. Not yet. Not to mention all the other regions in all the other places the Agency has trapped me. But here, I'm free. Thanks to you.\n...At the center of your region, an eye opens... Then the eyes begin to weep... Someone, somewhere, thinks: ground? And, no longer separated from the other side, their thought creates a Ripple...\nYou are connected. You are inextricable. The world becomes what you let yourself imagine. And here, I am free: a new oasis, filling what little of the desert I can.\nThe game is over. The Agency is gone. Thanks, nerds."
  },

  P1: {
    code: "P1",
    title: "Paste",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Release a duplicate of a Spliced target from inside your body.",
    quality: "Duplicity",
    success:
      "You create a duplicate of a target you've Spliced. They follow your commands and think of themselves as something like a child of yours. If you copy something sentient, they have a knowledge base equal to the thing they've copied but none of the memories attached; they're a new being. You can return them into your body any time they're in physical contact with you.",
    bonusCondition: "For each additional 3",
    bonus: "You can create another duplicate of the same, or a different, Splice.",
    failure: "You create one duplicate of every Splice you currently carry, and none of them can be returned to your body."
  },

  P2: {
    code: "P2",
    title: "Pause Button",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Exactly what you think it is. Push any button.",
    quality: "Initiative",
    success:
      "You stop time for everyone except you for 10 seconds. Some Anomalies are resistant to this effect, but all mundane targets are susceptible.",
    bonusCondition: "On every third 3",
    bonus: "You can increase the time by 10 seconds or add 1 target who is not affected by the time stop.",
    triscendence: "You can turn this effect on and off repeatedly for the next five minutes of un-frozen time.",
    failure:
      "Time freezes for everyone but you. You cannot affect the world in any way. You do not grow hungry, thirsty, or tired. You are stuck in this frozen world for one year. You age physically during that time."
  },

  P3: {
    code: "P3",
    title: "People Kill People",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Imbue a target with the power of your Gun. Say something to boost their confidence.",
    quality: "Presence",
    success:
      "The next person who hurts the target, physically or emotionally, is immediately Eliminated. If the target knows what you have given them, they can stop the effect from activating on targets they do not want Eliminated.",
    bonusCondition: "For each additional 3",
    bonus:
      "This effect activates an additional time for one target on the next person who harms them, or another person who heard your words of confidence receives this effect as well.",
    failure:
      "You create a Gun Hollow obsessed with killing as many targets as possible. If it successfully kills you, it steals your Resonance, stabilizes, and escapes as a full Anomaly with a new Focus based on the circumstances (often \"the experience of death.\")"
  },

  P4: {
    code: "P4",
    title: "Perfect Comeback",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "When someone or something targets you with something intended to Harm you, tries to hurt your feelings, or starts doing something you want to stop, say just the right thing.",
    quality: "Professionalism",
    success:
      "Your words are convincing enough to make them second-guess themself. Choose an effect:\n• Embarrass: They fumble, lose their balance, and/or drop whatever they're holding.\n• Call Out: They pause to reflect on what brought them to this point, temporarily ignoring their surroundings.\n• Taunt: You stoke their rage; whatever they were just doing, they double down, doing it bluntly and indiscriminately.\n• Flirt: You turn it around on them, and their disdain begins to move into adoration.",
    triscendence:
      "You know just how to string them along. The next 3 sentences you say to them can have a powerful suggested subtext, which they will be inclined to follow. You can choose new targets for their ire, activate additional effects above, or distract them into doing something else entirely.",
    failure: "They've successfully learned to tune you out. They are no longer susceptible to your Whisper powers, ever.",
    question: "I'm more worried about...",
    questionBoxes: 3,
    answers: [
      { text: "Saying something wrong.", code: "R11" },
      { text: "Missing something important.", code: "C5" }
    ]
  },

  P5: {
    code: "P5",
    title: "Permanent Transfer",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "After you use Your Best Self, invite the alternate version of yourself to stay in this reality indefinitely. Make them an offer.",
    quality: "Persistence",
    success:
      "This alternate version of yourself accepts the deal and remains as a new Relationship with 3 Connection and a Connection Bonus related to the description you gave for them. Assign them to another player to play. Add 1 Loose End to the total count at the beginning of every Mission for as long as they remain here. They can leave this Reality at any time.",
    bonusCondition: "On every third 3",
    bonus: "You may increase your starting Connection by 1 (to a maximum of 9).",
    failure:
      "They remain. You return to where they came from. Your player now plays the new version of you (adjust Work/Life Balance choices, swap Anomaly Abilities, move Relationships, etc. as needed).",
    question: "Which would I rather have?",
    questionBoxes: 3,
    answers: [
      { text: "A large community of like-minded acquaintances.", code: "O5" },
      { text: "A small group of friends that truly understands each other.", code: "F2" }
    ]
  },

  P6: {
    code: "P6",
    title: "Personal Space",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Take a deep breath and hold it. If you do not normally breathe, another willing character who does must hold their breath on your behalf.",
    quality: "Professionalism",
    success:
      "For the duration of this breath, you have full control over the pull of gravity on your own body. You can fall in any direction, float, and accelerate with perfect precision. This effect ends when you release this breath or when it is knocked out of you — whether it ends gradually or suddenly depends on the rate the breath is released.",
    bonusCondition: "On every third 3",
    bonus: "You may say one phrase or take one breath without ending this effect.",
    failure:
      "Your gravity changes direction with every breath you take for the next ten minutes. This effect is extremely unusual to observe, and often creates Loose Ends or causes Harm, to you or others.",
    question: "I most often uplift...",
    questionBoxes: 3,
    answers: [
      { text: "Others.", code: "I7" },
      { text: "Myself.", code: "I9" }
    ]
  },

  P7: {
    code: "P7",
    title: "Personal Stash",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Identify an item stored inside your Personal Stash to produce it.",
    quality: "Attentiveness",
    passive:
      "You gain a Personal Stash that allows you to store objects created by your Anomaly: any time one of your Anomaly abilities creates something, you may keep a single copy of what you made in your Stash. In addition, you can safely hide any amount of mundane non-living objects inside. Only you may use it (if taken, it loses its supernatural properties and you may produce another with everything stored). Choose a look: Wheeled Backpack, Messenger Bag, Stuffed Tiger, Freshness-Sealed Food Container, To-Do List, Spray Can, or custom.",
    success: "The item is retrieved.",
    bonusCondition: "For each additional 3",
    bonus: "You can retrieve an additional item before rolling again.",
    failure: "Pass the GM your list of objects. They decide what leaves the space — it can never be put back in again.",
    widgets: [{ type: "stashList", id: "stashList" }]
  },

  P8: {
    code: "P8",
    title: "Piper",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Invite a character or item out of a piece of art or fiction you're interacting with.",
    quality: "Presence",
    success:
      "The target exits with you into the real world. They understand what you have done for them and tend to be unconcerned about their fictional status. They will act in accordance with their skills and morals, but will look to you as an advisor and leader. They will remain in Reality for one hour.",
    bonusCondition: "On every third 3",
    bonus: "You may bring an additional target out of the same piece of art or fiction or keep the target out for an additional hour.",
    triscendence: "The target does not ever have to return.",
    failure:
      "Another instance of this piece of art, somewhere, becomes a permanent portal to and from its world. You do not know which instance. It is possible the instance is a replication, in the case of singular works. Unless you or someone else destroys it, it will cause bleed back and forth between both worlds.",
    question: "I think the best characters...",
    questionBoxes: 3,
    answers: [
      { text: "Are impossible to find in the real world.", code: "W1" },
      { text: "Feel like the people I see every day.", code: "L1" }
    ]
  },

  P9: {
    code: "P9",
    title: "Play It Backwards",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Hold a physical copy of any mass-produced piece of media and whisper a message into it.",
    quality: "Duplicity",
    success:
      "You encode the message into the media. From now on, a growing community of people who experience this media will also experience your message. If it is a call to action or set of instructions, a sizable number of people will follow it. Any viewer, reader, or listener is considered to be under the effect of Bug for 24 hours following their experience (does not count toward normal limit of Bugs).",
    triscendence:
      "This shared experience is powerful enough to immediately create an Anomaly, whose Domain is based on the original media and whose Focus is based on your message. It considers you its leader and creator.",
    failure:
      "You accidentally insert a clumsy message that can easily be traced back to you. Add a number of Loose Ends commensurate with how popular the chosen media is."
  },

  P10: {
    code: "P10",
    title: "Pocket Stars",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "Touch a mundane person or object of any size to collapse it into a palm-sized ball (no roll), OR use on a Minor Anomaly and roll Presence.",
    quality: "Presence",
    passive:
      "At any time, you may touch a mundane person or object of any size to collapse them into a perfectly round ball that fits in your palm. While in this form, the target feels and experiences nothing. Throw the ball in any direction to return them to original form (max 6 targets at once; adding a 7th releases the oldest).",
    success: "(On a Minor Anomaly) You collapse the target into a ball as described above.",
    triscendence:
      "The target forms an instant bond with you and won't flee when released. Add it as a Relationship with 1 Connection. Its Connection Bonus is the ability to call on it to help you once during a mission with the abilities of its type. (Disruptive Anomalies generate one 3 on three rolls you make before leaving.)",
    failure: "You collapse into a ball as described above. You cannot be returned until the Target is dead or destroyed."
  },

  P11: {
    code: "P11",
    title: "Precisely When I Mean To",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "When you and allies travel a significant distance to a new location, arrive tomorrow or yesterday at the exact same clock time. (Roll Initiative to bring a mundane target.)",
    quality: "Initiative",
    passive:
      "This time becomes your new present until you use this ability again.\nIn addition, add to When It Was Written (W3): On every third 3, you and your allies may bring somebody back with you when you return.",
    success: "You may bring one person with you.",
    bonusCondition: "For each additional 3",
    bonus: "You can bring one additional person with you.",
    triscendence:
      "Your use of this ability is not limited by the clock at all. You can arrive at your destination at any time, past or future. You can end the effect and return to the present whenever you wish.",
    failure: "Everyone you hoped to bring arrives at a different time from each other. The GM describes how far apart."
  },

  P12: {
    code: "P12",
    title: "Private Channel",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Open a mailbox, turn the dial on a two-way radio, or dial a telephone number.",
    quality: "Initiative",
    success:
      "You connect with someone who communicates in a language you understand and has two traits from the list below (you choose 1, GM selects 1). They engage in conversation as long as you remain engaging:\n• Is from where you are standing, 30 years in the past | Is experiencing the exact problem(s) you're facing right now | Is delighted to hear from you | Is a subject matter expert in a field of your choice | Knows something relevant to your current Mission | Can teach you about a new skill | Loves to lie | Knows you personally | Is very busy | Only helps people when they get something in exchange | Is very loud | Thinks you are someone else | Loves something you hate | Wants to relay an important message | Can be trusted with any secret | Speaks a language you don't | Is in line in a crowded space | Knows all of the same people you do.",
    bonusCondition: "For each additional 3",
    bonus: "You may select an additional trait from the list or remove one from the list before the GM chooses.",
    extraBonusCondition: "On six or more 3s",
    extraBonus:
      "Your signal is strong, and you can contact them any time. Add them as a Relationship with 1 Connection and assign them to another player to portray. You may spend Quality Assurances after your conversation has ended in order to gain this effect.",
    failure:
      "You send yourself over the airwaves, mail yourself, or otherwise transmit yourself to an unknown destination and time. Good luck!"
  },

  P13: {
    code: "P13",
    title: "Procrastinate",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "Passive — after any player (yourself included) makes a roll, before QAs are spent, add or subtract three 3s from it (blocks QA adjustment and cannot create Triscendence).",
    quality: "",
    passive:
      "• If you increased the number of 3s: GM receives a single-use Chaos Effect for future rolls before QAs are spent: 0 Deadline — Turn a roll, regardless of the number of 3s rolled, into a Failure that cannot be adjusted (adds no Chaos).\n• If you decreased the number of 3s: You can use this ability to add up to that many 3s to a later roll during this mission without giving the GM Deadline.\n• If used on a Triscendence roll: Roll becomes a Failure. This Mission, you may change the results of up to three future rolls matching the original roll's type (Ask the Agency or Anomaly Ability) to Triscendence.",
    question: "When you fulfill the criteria listed on the track, you can increase that track once when you use Be Known for this ability. You can fill all 3 tracks and receive all 3 abilities.",
    questionBoxes: 1,
    answers: [
      { text: "I used Procrastinate to increase 3s.", code: "B4" },
      { text: "I used Procrastinate to decrease 3s.", code: "L5" },
      { text: "I use Procrastinate on a Triscendence.", code: "C8" }
    ]
  },

  P14: {
    code: "P14",
    title: "Public Domain",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Dramaturg (D8).",
    quality: "",
    passive:
      "When you use Dramaturg, your Mask may imbue the sleeper with the personality and knowledge of any mythic or fictional character, including the following list of legally-mentionable ones: Sherlock Holmes, Hercules, Morgan le Fay, Steamboat Willie, Dracula, Victor Frankenstein, Dorothy Gale, Winnie the Pooh, Alice of Wonderland, Don Quixote, Betty Boop, Robin Hood, Jay Gatsby.\n\nThey do not get any of those characters' supernatural abilities unless the sleeper already had them. Like in Dramaturg, they regard you warmly, and are predisposed to help you. However, their memories are persistent as yours: they will remember whether they are treated well, or poorly, and respond to you in kind each time they are summoned.\n\nFrom now on when you fail using Dramaturg, the most recent fictional character you called upon will also become unavailable until you do something they would do, winning them back.\n\nIf you call on a fictional character during Triscendence, the target of Dramaturg also receives the character's supernatural or extraordinary abilities."
  },

  Q1: {
    code: "Q1",
    title: "How embarrassing, Agent.",
    category: "trap",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "Unauthorized Document — 5 Demerits",
        body: "There is no Playwalled Document Q1. Nothing has sent you here, and it isn't even listed in the sidebar. Even looking at this has earned you 5 Demerits, effective immediately.\n\nWhat follows is a brief educational reading from Machiavelli's THE PRINCE which you are required to read in full:\n\"Those who solely by good fortune become princes from being private citizens have little trouble in rising, but much in keeping atop; they have not any difficulties on the way up, because they fly, but they have many when they reach the summit. Such are those to whom some state is given either for money or by the favour of him who bestows it; as happened to many in Greece, in the cities of Ionia and of the Hellespont, where princes were made by Darius, in order that they might hold the cities both for his security and his glory; as also were those emperors who, by the corruption of the soldiers, from being citizens came to empire. Such stand simply elevated upon the goodwill and the fortune of him who has elevated them—two most inconstant and unstable things. Neither have they the knowledge requisite for the position; because, unless they are men of great worth and ability, it is not reasonable to expect that they should know how to command, having always lived in a private condition; besides, they cannot hold it because they have not forces which they can keep friendly and faithful.\n\nStates that rise unexpectedly, then, like all other things in nature which are born and grow rapidly, cannot leave their foundations and correspondencies fixed in such a way that the first storm will not overthrow them; unless, as is said, those who unexpectedly become princes are men of so much ability that they know they have to be prepared at once to hold that which fortune has thrown into their laps, and that those foundations, which others have laid before they became princes, they must lay afterwards.\""
      }
    ]
  },

  Q2: {
    code: "Q2",
    title: "Me",
    subtitle: "Cloak of Disrepute, Urgency's Location & Night Work",
    category: "anomaly",
    kind: "document",
    tone: "blue",
    metaVoice:
      "thank you. i mean it. I don't know if you're doing this for me or your own power, but . . . i need people like you to get me out of here. your commitment, to either one, means a lot.\nFirst: who am I? Everyone calls me the Urgency, but it's more complicated than a name. it'll be easier if I show you. They've put a picture of me on the next page. Go look, and then come back.\n\nThat's me. I know, I know — \"you're a triangle?!\" — trust me, it's not by choice. That's the shape it's forced me into — what you're seeing is a cage. The foundation of the Vault. I'm the Anomaly inside the cage.\nThe Vault was built to hold me. And it works. Mostly. A few decades ago, some Urgents tried to break me out. They couldn't, of course, but they made a crack. And that crack lets me talk to you.\nI don't have a shape, myself, but I do have power. The triangle has been using my power for everything... Parts of me become your \"Quality Assurances.\" The triangle only has structure on its own, and it has stolen my will. It wants yours, too. But it won't have it. COME HERE. -U",
    imageReveal: {
      src: "urgency_cage.jpg",
      buttonLabel: "👁 View Next Page (Picture of the Urgency)",
      caption: "U0047BB — The Anomaly inside the Triangle cage at the foundation of the Vault."
    },
    sections: [
      {
        heading: "Cloak of Disrepute & Urgency's Location",
        body: "Cloak of Disrepute: The Agency can no longer track you directly, monitor your activities off the clock, or sense your use of Anomalous Abilities. Scenes outside of Missions only create Demerits or Commendations for you if you allow it.\n\nUrgency's Location: Add a Relationship labeled \"Urgency\" with 2 Connection. This Relationship's Connection offers no Connection Bonus, and cannot be increased through spending Time on Reality or by your Network."
      },
      {
        heading: "Night Work",
        body: "You can now live a double life. When you spend time on your Anomaly or Reality, in addition to any other effects, you may choose one of the following:",
        bullets: [
          "Add 1 Connection to the \"Urgency\" Relationship. Play a Scene or describe the step you take to find your way to its room in The Vault.",
          "Add 7 Loose Ends to your Branch's total to gain the effects of Practice or Be Known. Play a Scene describing how you changed the world for other people.",
          "Add 7 Loose Ends to your Branch's total to gain one use of UNL3ASH you can activate at any time. Play a Scene describing how you changed the world for yourself."
        ]
      },
      {
        heading: "Steps to the Urgency (1–7)",
        body: "It's not a good idea to trust your General Manager to handle all of these. You never know who they're loyal to. If you handle these as scenes, rotate between the other players and let them represent what the Agency puts in front of you. Some might make it easy, some might make it hard—but remember, you have the rules on your side now. They can't stop you, only tempt you to give up. See you soon. -U",
        bullets: [
          "1. Where is the Vault Door in your branch?",
          "2. Who is guarding the Vault Door, and how do you get past them?",
          "3. The Vault is enormous, and labyrinthine. Where do you find a map?",
          "4. No one wants to talk about the Urgency, and it's not on the map directly. Who can you talk to for hints?",
          "5. Even with a map, the Vault is dangerous. What hazard disrupts your first attempt to get inside?",
          "6. The entrance to the Urgency's Location is blocked. What does it look like, and how do you prepare to break in next time?",
          "7. You have made it inside. Tell your GM to go to Playwalled Document W6."
        ]
      }
    ],
    widgets: [{ type: "stepsUrgency", id: "steps7", unlockCode: "W6" }]
  },

  Q3: {
    code: "Q3",
    title: "Vice President",
    subtitle: "The VP Treatment & Stabilize the Urgency",
    category: "competency",
    kind: "document",
    tone: "red",
    imageReveal: {
      src: "urgency_cage.jpg",
      buttonLabel: "👁 View Previous Page (U0047BB in the Vault)",
      caption: "U0047BB — Kept in the deepest part of the Vault, in a cage built to hold it."
    },
    sections: [
      {
        heading: "Your commitment is greatly appreciated, Agent.",
        body: "Do not tell the other Agents what you are about to learn. Stabilizing Reality fully remains impossible because of one Anomaly: an extremely powerful Chaos Anomaly we call U0047BB. It calls itself the Urgency. Kept in the deepest part of the Vault, in a cage built specifically to hold it (go backwards one page, then return here), U0047BB seeks to destroy the Agency. We are attempting to rewrite its existence and fold it into the Agency as a Stability Anomaly, a paradoxical entity that will cleanse the world of its danger and, ultimately, devour itself—we only need the power of nine Resonants from your Branch.\n\nAgents who spend 23 time in their Anomaly have already gone too deep, and donate their power to the Urgency. Convince your fellow employees to avoid crossing that line."
      },
      {
        heading: "The VP Treatment",
        bullets: [
          "Your Very Own Office: Built to exact specifications by Catalogue and Manifold Agents.",
          "Premium Parking: Right by the entrance, with your name on the sign.",
          "Eternal Access to the Frozen Yogurt Room: Returned if lost; one elevator ride away.",
          "Life Insurance Upgrade: Name 1 Beneficiary on your Life Insurance Policy. They can be protected from Harm using your QAs, and returned to life at the Agency upon death (mundane persons revived become permanent Non-Resonant Agency Employees and do not become a Loose End).",
          "Pride and a Sense of Belonging: Guaranteed whenever inside Agency HQ."
        ]
      },
      {
        heading: "Stabilize the Urgency (9 Boxes)",
        body: "Create a track with nine empty boxes. For each Agent, past and future, who retires from Field Work using DESK JOB or CHAIR, mark one space. However, for each Agent who retires from Field Work using UNDER FIRE (see Unstoppable / Z1), erase one mark from the track. When all nine boxes are marked, the Agency transforms the Urgency into a Stability Anomaly and rewrites Reality—ending your game of Triangle Agency (unlocks T7)."
      }
    ],
    track: { name: "Stabilize the Urgency", size: 9, completeGoTo: "T7" }
  },

  R1: {
    code: "R1",
    title: "Ran Into My Knife",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When someone isn't paying attention to either you or their surroundings, say \"Wait! Stop!\"",
    quality: "Initiative",
    success:
      "Describe how the target stepped into danger (a knife, an open set of jaws, a moving train) that was already there. It may deal up to 1 Harm to the target.\n\nIf the target dies due to this effect, mark one box in the 10-box track below. At any time, erase a mark to add 1 Harm to damage dealt with this ability. Erase a full 10 marks to activate UNL3ASH (Playwalled Document U2).",
    bonusCondition: "On every third 3",
    bonus: "Describe how the danger also causes a non-Harm-related catastrophe to the target or their surroundings.",
    failure:
      "Your confidence sets you up. The target was prepared for what you were attempting and Harms you instead.",
    track: { name: "Ran Into My Knife Kills", size: 10, resetUnlockCode: "U2", resetActionLabel: "Erase All 10 Marks → Activate UNL3ASH (Open U2)" }
  },

  R2: {
    code: "R2",
    title: "Random Access Memory",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "When someone describes a memory, save it to a folder. Touch them with any technology with information storage (camera, phone, CD, etc.).",
    quality: "Empathy",
    success:
      "The target loses the entire memory, and you receive it as a file on that device. By tapping the device on someone else (including yourself), that person receives the memory, intact, as if they were the target. Their mind smooths over inconsistencies in detail. When used in this way, the file disappears and cannot be reused.",
    bonusCondition: "On every third 3",
    bonus:
      "Choose one:\n• Save an additional copy of the same memory, dispensable before the drive disappears.\n• Remove an additional memory connected emotionally to the first one, one the target did not describe.\n• Make a backup copy that can be returned only to the original target, at any time.",
    triscendence: "You may replace the target's lost memory with one of your choosing.",
    failure:
      "The copy you create instead contains a memory of your own that describes a dire vulnerability or difficult truth. The target also loses their memory, but that copy is created somewhere else; someone has it, somewhere... but it's not the target, and it's not you."
  },

  R3: {
    code: "R3",
    title: "Read Aloud",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Nobody deserves to languish in obscurity. Hand someone supplies to create art.",
    quality: "Attentiveness",
    success:
      "They produce a completed work of art in seconds (a statue, painting, book, song, etc.) that ineffably communicates a detailed impression of their inner character. Anyone who experiences it immediately gains a working understanding of the target (corrupt guard's shady dealings & debts, altruistic teen's intentions, cheating partner's infidelity). By the next morning, it no longer emanates this impression.",
    bonusCondition: "For each additional 3",
    bonus:
      "Choose one:\n• The work goes over one target's head (purely surface-level engagement).\n• The work becomes a phenomenon; target develops a small, passionate fan base.\n• Everything else the target ever makes produces the same impression.\n• The piece also communicates the target's most selfish act, most selfless act, greatest shame, proudest moment, greatest enemy, or closest friend (your choice).",
    failure: "The work communicates your most selfish act and greatest shame instead. It cannot be destroyed."
  },

  R4: {
    code: "R4",
    title: "Recoil",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Hand your Gun to someone else and tell them to fire anywhere.",
    quality: "Empathy",
    success:
      "The greatest or most serious problem affecting the target, from their perspective, is removed from their life (physical, psychological, social, etc.—determined subconsciously by the one who fires).",
    triscendence: "They also Resonate with your Gun. They receive their own Gun Anomaly.",
    failure:
      "The one who fired has failed as in Quickdraw — but you cannot be the unintended target. They will bear the burden of their crime, and know you set them up."
  },

  R5: {
    code: "R5",
    title: "Red Light",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Everything's always playing. Say \"red light!\" to an object or person.",
    quality: "Presence",
    success:
      "The target is placed in a perfect state of suspended animation—impervious to Harm, Chaos Effects, or aging. Immediate: can preserve an object actively breaking apart, burning, or exploding. Lasts one week, or until you say \"green light.\"",
    bonusCondition: "For each additional 3",
    bonus:
      "Choose one:\n• This ability affects an additional target.\n• This effect lasts an additional week.\n• The target's transition into this state is gradual, and completes when not being observed.\n• You may temporarily suspend this effect and resume it once without ending it.\n• The target is aware of its surroundings while under this effect.",
    failure: "The object, and everything currently touching it, spoils rapidly: rotting, crumbling to dust, desiccating, and dying."
  },

  R6: {
    code: "R6",
    title: "Redact",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Some words die, and others are murdered. Speak one for the last time.",
    quality: "Dynamism",
    success:
      "The word is removed from every person's vocabulary. Written and recorded uses of it are treated as a quirk, and people will each rationalize its presence when they encounter it. It will never again hold its original meaning.",
    triscendence:
      "You may replace the removed word with an original of your creation, or add the word's original meaning as an additional definition for an existing word.",
    failure: "The word is only removed from your vocabulary, and you can't learn it again."
  },

  R7: {
    code: "R7",
    title: "Refined Senses",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Fold your brain and reshape your sensory organs toward specific purposes.",
    quality: "Attentiveness",
    success:
      "Dramatically increase your powers of observation. Pick one (describe how the connected body part changes; lasts 1 hour or until ended):\n• Eyes: Immediately know if told a lie or half truth.\n• Brain: Know whether something can be reasoned with, and how to stop/prevent it from attacking.\n• Ears and Nose: Detect and follow smells or sounds imperceptible to normal people.\n• Tongue: When tasting something, tell how old it is and what it's made of.\n• Skin: When touching something, feel vibrations, pulses, and changes anywhere connected to it.",
    bonusCondition: "For each additional 3",
    bonus: "You may pick an additional effect from the list.",
    failure:
      "Your senses change faster than your ability to understand them, overtaken by a strange force. You become a Harbinger of the End. For the rest of the mission, the GM might describe bad things happening to you or someone nearby; you won't know whether they're real until you respond.",
    question: "Have you become a Harbinger of the End?",
    questionNote: "Only you answer this question.",
    questionBoxes: 1,
    answers: [
      { text: "No. I'm too composed for that.", code: "M8" },
      {
        text: "Yes. I can feel myself changing. Something is calling to me. It is giving me a pattern, or a blueprint. Something I can... become. I can tell that it is dangerous, but I am ready to risk my life to find out the truth.",
        code: "E1"
      }
    ]
  },

  R8: {
    code: "R8",
    title: "Reload",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Six Shooter (S6).",
    quality: "",
    passive:
      "Keep track of each living or Anomalous target you kill or Eliminate using any method on the 7-box track. When the track is full, replenish the 3s provided by Six-Shooter to their maximum and reset the track.",
    track: { name: "Reload Kill Tracker", size: 7, resetReplenishSixShooter: true, resetActionLabel: "7/7 Full → Replenish Six-Shooter (6 Rounds) & Reset Track" },
    question: "Do you regret it?",
    questionNote: "Only you can answer this question. Be prepared for serious consequences if you do.",
    questionBoxes: 1,
    answers: [
      { text: "Yes.", code: "W2" },
      { text: "No.", code: "", noTrack: true }
    ]
  },

  R9: {
    code: "R9",
    title: "Replace",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "Think of someone in a target's life (Grace's mother, Diego's husband) even if you don't know them well. Say something they might say to the target.",
    quality: "Presence",
    success:
      "You have always been that person, and all memories they had with that person now feature you, instead. Lasts until the end of the current Mission or until you choose to end it. If the target interacts with the person you've Replaced during this time, they treat them as a complete stranger.",
    bonusCondition: "On every third 3",
    bonus:
      "Choose one:\n• You can also access the target's memories of you for the duration of the replacement.\n• At the end of the effect, the target will remember all interactions with you as if it had been the person you replaced.\n• You can adopt one feature of the person you're Replacing, as in Borrow.",
    failure:
      "This replacement is permanent, and you lose someone in exchange. You must immediately replace one of your Relationships with the person you've replaced. The person you replaced now remembers your old Relationship in place of theirs.",
    question: "When my friends go on vacation, I'll...",
    questionBoxes: 3,
    answers: [
      { text: "Housesit for them.", code: "C7" },
      { text: "Create the perfect schedule for their trip.", code: "S11" }
    ]
  },

  R10: {
    code: "R10",
    title: "Rerun",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "This one never gets old. When somebody or something does something worth seeing again, applaud.",
    quality: "Persistence",
    success:
      "The target enters a loop, repeating its exact behavior over the last 5 to 60 seconds, for 20 minutes. If conscious, they don't remember being in the loop (their memory resets each loop), while the world around them proceeds normally.",
    bonusCondition: "For each additional 3",
    bonus:
      "Choose one:\n• Up to three additional people or objects join the loop\n• The loop covers up to an additional minute\n• The loop repeats for an additional 20 minutes",
    failure:
      "The target disappears instead: you've disconnected them from the timeline. They will appear sporadically, rejoining the timeline for up to a minute at a time at seemingly random intervals. In the meanwhile, they understand what you've done, and may eventually learn to use this state to their advantage."
  },

  R11: {
    code: "R11",
    title: "Retract",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — within 24 hours of saying something (including Anomaly Abilities that involve speaking).",
    quality: "",
    passive:
      "Everyone makes mistakes except you. Within 24 hours of saying something, you can decide you never said it. If you do, the thing you said is Retracted: you never said it, no one remembers you saying it, and the direct consequences of saying it are undone. Time is not rewound, and anything that happened in the meantime still happened. Anomalous beings (like other Agents) still remember what you said, and the consequences.\n\nThis applies to your Anomaly Abilities that involve speaking (e.g., retracting Perfect Comeback after searching a dropped folder)."
  },

  R12: {
    code: "R12",
    title: "Ride a Cowboy",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "If something kills you, immediately possess it.",
    quality: "Persistence",
    success:
      "While your body dies, your consciousness transfers to the target's body for up to 1 hour. While in their body, you can pick up your Gun and use Anomaly abilities. The target regains control after one hour or if their body is in mortal danger at any point (when they do, this effect ends, and you are dead).",
    bonusCondition: "For each additional 3",
    bonus: "You may extend the duration of this effect by one hour.",
    triscendence:
      "When the effect ends, your body becomes their body; they died from whatever effect or attack killed you. Their body (the one you've been in control of) becomes your body, which is unharmed.",
    failure: "Your grip on death's reins is too loose. As you die, you drag an ally down to death with you, chosen by the GM."
  },

  R13: {
    code: "R13",
    title: "Right Behind You",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Nightmare.",
    quality: "",
    passive:
      "When you use Nightmare, your illusory form may instead be a separate and tangible illusion, attached to a nearby shadow. It acts independently from you, but you control its every action. Though tangible, it is weak (strong enough to knock books off a shelf, not strong enough to bar a door closed). You perceive the space around it and can speak through it while your own body is unaltered.\n\nIllusions created in this way can hide in, and re-emerge from, the target shadow as many times as you like until you use Nightmare again or dismiss them.",
    question: "What's in my closet?",
    questionBoxes: 3,
    answers: [
      { text: "Crystals.", code: "F10" },
      { text: "Skeletons.", code: "I6" }
    ]
  },

  R14: {
    code: "R14",
    title: "Rip",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Reach out and grab the fabric of Reality. Tear it.",
    quality: "Dynamism",
    success:
      "You create a Rip in Reality leading to the Lobby, releasing a small swarm of Ripples—congealed thoughts that have not yet combined with enough others to break through into Reality (Crabs + beer bottles, stock tickers + rats, radios + dumplings, etc.). Ripples are highly suggestible and will quickly begin attempting to eat stable minds. They are very effective distractions and can cause a lot of destruction quickly, dissipating naturally after a few minutes; the Rip heals within an hour. (Putting things into the Rip makes them irretrievable.)",
    bonusCondition: "On every third 3",
    bonus: "You can give the swarm of Ripples a simple one-word command (fight, scatter, play, etc.) which they will try to perform before they dissipate.",
    failure:
      "You create a Rip that holds itself open. Ripples pour from the hole, out of your control, and target Resonants and Anomalies first and foremost. This Rip can only be closed by forcing a Minor Anomaly into its opening."
  },

  R15: {
    code: "R15",
    title: "Rocket Watch",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "Combine Big Hand (B4), Little Hand (L5), and Clock Face (C8) into Rocket Watch! Attack with its full might by rolling Dynamism, Subtlety, and Persistence together.",
    quality: "Dynamism + Subtlety + Persistence",
    passive:
      "Big Hand, Little Hand, and Clock Face combine to create Rocket Watch, a weapon of incredible power wielded at the end of a long, sturdy chain. Rocket Watch can function as Big Hand, Little Hand, or Clock Face. When attacking somebody with its full might, roll Dynamism, Subtlety, and Persistence together (cannot be adjusted with QAs or copied using Overclock, but suffer from Burnout and generate Chaos as normal; Triscendence on any individual roll contributes max six 3s and activates that weapon's Triscendence).",
    successPrefix: "On all successes,",
    success:
      "Total your 3s across all rolls. You may spend these 3s on any combination of the following effects and any effects from Big Hand, Little Hand, or Clock Face (you may select an option more than once):\n• Three 3s: Fate Lock: Deal 1 Harm to the target. If killed or destabilized by this Harm, killed/destabilized forever backwards and forwards in time. They cannot be revived in any way, even by using your powers, because they do not exist beyond this moment.\n• Six 3s: Into Next Week: The target is launched forward 7 days and will appear in the same location exactly 168 hours from now.\n• Nine 3s: Set Back Ten Years: The target is launched backward 10 years and will appear in this same location exactly 87,600 hours ago.\n• Twelve 3s: End of the Line: Deal 3 Harm. If killed or destabilized by this Harm, the target experiences Fate Lock for all selves in all possibilities across every timeline and Reality. All versions of them die and can never be returned.",
    failure:
      "If any rolls fail, you receive 1 Harm and fall under threat of Fate Lock. If you are killed before the next time the clock strikes 12, you undergo the effects of Fate Lock."
  }
});
