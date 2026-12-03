/* ============================================================================
   TRIANGLE AGENCY — COMPLETE A.R.C. DATASET & TRACK DEFINITIONS
   ============================================================================ */

window.TA_DATA = (function () {
  const QUALITIES = [
    "Attentiveness",
    "Duplicity",
    "Dynamism",
    "Empathy",
    "Initiative",
    "Persistence",
    "Presence",
    "Professionalism",
    "Subtlety"
  ];

  const QUALITY_DESCRIPTIONS = {
    Attentiveness:
      "Showing attention to detail, understanding complicated information, and discovering what someone is trying to hide.",
    Duplicity:
      "Lying, convincing while unconvinced, and supporting while internally unsupportive.",
    Dynamism:
      "Aggressing, dominating, taking action, and using force to get your point across.",
    Empathy:
      "Relating to other people, expressing concern, finding weaknesses, and connecting.",
    Initiative:
      "Forward thinking, moving quickly, and handling things before they become a problem.",
    Persistence:
      "Refusing to back down, putting pressure on, overwhelming and irritating into action.",
    Presence:
      "Standing out in a room, commanding a group, inspiring and intimidating.",
    Professionalism:
      "Showing poise under pressure, resisting distraction, interrupting mind-altering effects.",
    Subtlety:
      "Working quietly, avoiding unnecessary attention, and performing actions with careful precision."
  };

  const ANOMALIES = {
    whisper: {
      id: "whisper",
      name: "Whisper",
      tagline: "It's for you.",
      description:
        "Whisper Anomalies edit their own story as it's told. Masters of the moment when sound becomes information, Whisper Resonants know just what to say and always get that \"yes!\"",
      detailTable: null,
      abilities: [
        {
          name: "Say Again?",
          trigger:
            "Respond to a spoken sentence with the phrase \"Say again?\" and tell the group what the target says instead of what they said initially.",
          quality: "Presence",
          success: "The target believes that the new sentence is what they meant.",
          bonusCondition: "On six or more 3s",
          bonus: "You may speak for the target at any time in the next hour.",
          failure:
            "The target is unaffected, and for the next 3 hours you can only speak using the words in the sentence you intended for them.",
          question: "When someone interrupts me, I give them...",
          answers: [
            { text: "The benefit of the doubt.", code: "T2" },
            { text: "A piece of my mind.", code: "P4" }
          ]
        },
        {
          name: "Tip of the Tongue",
          trigger:
            "Open your mind to the thoughts of someone nearby. Let their words reach your voice.",
          quality: "Empathy",
          success: "You say what the target wishes they were saying right now.",
          bonusCondition: "On every third 3",
          bonus:
            "You may ask a question about something currently relevant to the target and receive an answer from the GM. The question and answer must be spoken out loud by your character.",
          failure: "You admit something you don't want anyone to know.",
          question: "When I need to fit in somewhere, I...",
          answers: [
            { text: "Jump in and act like I belong.", code: "A11" },
            {
              text: "Gradually infiltrate after a long period of careful reconnaissance.",
              code: "B9"
            }
          ]
        },
        {
          name: "Silence",
          trigger:
            "Open your mouth and emit a sound that adjusts frequency to cancel out the noises you make.",
          quality: "Subtlety",
          success:
            "None of your actions make a sound until after you make another roll or close your mouth.",
          bonusCondition: "For each additional 3",
          bonus:
            "You can silence the actions of one additional target until this effect ends.",
          failure:
            "Your frequency becomes imbalanced and you greatly amplify all sounds you make for the next hour.",
          question: "I go quiet...",
          answers: [
            { text: "So others can speak.", code: "S10" },
            { text: "So my next words hit harder.", code: "S8" }
          ]
        }
      ]
    },

    catalogue: {
      id: "catalogue",
      name: "Catalogue",
      tagline: "But wait, there's more!",
      description:
        "Two yolks in every egg. Extra socks in a load of laundry. Catalogue Anomalies create exactly what you need, exactly how you want it—limited only by creativity.",
      detailTable: null,
      abilities: [
        {
          name: "What's That Over There?",
          trigger: "Point somewhere nearby and say \"what's that over there?\"",
          quality: "Attentiveness",
          success:
            "You create an object where you're pointing. It can be any mundane thing you imagine that fits comfortably and harmlessly inside the space, but can only feature details or information you would know.",
          bonusCondition: "For each additional 3",
          bonus: "You may add another object nearby.",
          failure:
            "The GM will describe a different object that is now there, and it is either obviously out of place or extremely inconvenient.",
          question: "My friends would never hurt me, because...",
          answers: [
            { text: "They don't know how.", code: "Y1" },
            { text: "I hired them.", code: "I5" }
          ]
        },
        {
          name: "You Might Also Like...",
          trigger: "Hold any object small enough to carry.",
          quality: "Dynamism",
          success:
            "The object changes to a similar—but different—version of the object. (A green coat becomes a blue coat, a stuffed bear becomes a stuffed tiger, room key #203 becomes #204, etc.)",
          bonusCondition: "On every third 3",
          bonus:
            "You may give the object an additional variant you can freely swap it between, such as giving a cane an alternate self as a sword. This effect is permanent but it can only swap when you are handling the object.",
          failure:
            "The object is replaced with something entirely different. It can no longer be changed by this ability.",
          question: "To me, the customer is always...",
          answers: [
            { text: "Wrong.", code: "L2" },
            { text: "Right.", code: "J1" }
          ]
        },
        {
          name: "Your Best Self",
          trigger: "Open a container large enough to fit you entirely inside.",
          quality: "Duplicity",
          success:
            "An alternate version of you is inside. They have one particular skill that is useful to your current situation (whittling, whistling, whisking, etc). They disappear from your world within the hour.",
          bonusCondition: "On six or more 3s",
          bonus: "You can create an additional alternate self.",
          failure:
            "The alternate version you reveal is evil from your perspective. They have goals and priorities opposite yours and are committed to getting in your way until dealt with. They leave your world voluntarily only when satisfied by the changes they made to it.",
          question: "The enemy of my enemy is...",
          answers: [
            { text: "My friend.", code: "Y5" },
            { text: "Me.", code: "P5" }
          ]
        }
      ]
    },

    drain: {
      id: "drain",
      name: "Drain",
      tagline: "For me? You shouldn't have.",
      description:
        "Thirst that never quenches. Kind words that leave you empty. Drain Anomalies feed on desire, decay, and gradual loss—taking because it's how they live.",
      detailTable: null,
      abilities: [
        {
          name: "Would You Like Some More?",
          trigger:
            "To you, desire is a bucket. Poke a hole in it by saying \"Would you like some more?\"",
          quality: "Empathy",
          success:
            "The person you are speaking to becomes very interested in more of the last thing they enjoyed (attention, affection, ice cream, rest, etc.) as identified by you and the player of the character. This does not create an addiction or a compulsion, but makes that thing, if it's available, into leverage or distraction far beyond its worth.",
          bonusCondition: "For each additional 3",
          bonus:
            "You may spread their desire to one other nearby target to similar effect.",
          failure:
            "The target develops a loathing for the last thing they enjoyed. Your suggestion of more is insulting to them, and even thinking about that thing is revolting to them from now on.",
          question: "I can lead a horse to water...",
          answers: [
            { text: "But who drinks water?", code: "Y4" },
            { text: "But I'm drinking first.", code: "C1" }
          ]
        },
        {
          name: "Borrow",
          trigger:
            "Choose a feature of a mundane target and take it for yourself. Their face, their voice, their love, their fingerprints—now you have it, and they do not.",
          quality: "Duplicity",
          success: "This effect lasts for up to one hour.",
          bonusCondition: "For each additional 3, choose one",
          bonus:
            "• The target keeps a flawed version of what's borrowed.\n• The effect lasts an additional hour.\n• You may share what's borrowed with one other target.",
          failure:
            "The target loses what you've taken permanently, and no one gets it. They remember what they have lost.",
          question: "People love me because...",
          answers: [
            { text: "If they don't, I find new people.", code: "R9" },
            { text: "I make sure I'm flawless.", code: "S15" }
          ]
        },
        {
          name: "Universal Recipient",
          trigger: "When you receive Harm or are hurt in any way.",
          quality: "Persistence",
          success:
            "Select a nearby living person or Anomaly other than what hurt you. They are hurt instead, and you are unhurt.",
          bonusCondition: "For each additional 3",
          bonus:
            "You may choose an additional target who receives that same hurt.",
          failure:
            "Your pain cycles back on itself, and you are dealt that hurt triply. If there would be Harm remaining after your death, it finds additional nearby targets until it is all dealt.",
          question: "When someone hurts me...",
          answers: [
            { text: "It's a chance for a valuable lesson.", code: "S19" },
            {
              text: "They should not have done that. Why did they do that?",
              code: "B11"
            }
          ]
        }
      ]
    },

    timepiece: {
      id: "timepiece",
      name: "Timepiece",
      tagline: "You're welcome for the wait.",
      description:
        "Neverending school days. Memories vivid and unforgettable. Timepiece Anomalies set the world's schedule and don't bother with a calendar.",
      detailTable: null,
      abilities: [
        {
          name: "We've Got Time.",
          trigger:
            "When you or a target are in a hurry to complete a task (fix a car, escape a pursuer, etc.), check any clock and say \"We've got time.\"",
          quality: "Professionalism",
          success:
            "You're right. If the task is focused on and approached genuinely, it will be completed before the impending deadline.",
          bonusCondition: "For each additional 3",
          bonus:
            "You gain an additional minute of preparation before the deadline hits for other activities.",
          failure:
            "You are catastrophically, terribly wrong — and you don't know until it's too late. Your pursuer takes you by surprise, the deadline has already passed... where did all the time go?",
          question: "I know...",
          answers: [
            { text: "The deep magic.", code: "W3" },
            { text: "Kung-fu.", code: "C10" }
          ]
        },
        {
          name: "Overclock",
          trigger:
            "When you or an ally rolls for an Anomaly ability other than this one, after seeing the result, punch a clock.",
          quality: "Initiative",
          success:
            "You send the target back in time to assist themselves, allowing them to use the same ability a second time with an identical number of 3s. This second use can affect new targets and does not generate Chaos or Triscendence effects.",
          bonusCondition: "For each additional 3",
          bonus:
            "You add one 3 to the second use. This effect can make a roll exceed six 3s.",
          failure:
            "The original roll becomes a failure, and then the ability fails a second time. The second failure repeats on the same target or moves to a new target, whichever is worse. Chaos is not generated by the copied failure.",
          question: "I'll sleep when...",
          answers: [
            { text: "I'm tired.", code: "P13" },
            { text: "I'm dead.", code: "O7" }
          ]
        },
        {
          name: "Remember When",
          trigger:
            "Make someone feel an overwhelming rush of nostalgia for the time they let slip away. Hum a tune.",
          quality: "Empathy",
          success:
            "All past events, even recent ones, feel wistfully far away. The target is desperate to talk about their past and easily led toward subjects you're interested in—even typically secret or classified ones.",
          bonusCondition: "On every third 3",
          bonus:
            "You may request a particular memory or sequence be described in perfect detail—the GM will paint the entire scene, and it will not suffer the natural decay of memory. This effect can reveal information behind even Anomalous memory blockages or wipes.",
          failure:
            "The target becomes lost in their memories. They are overcome with emotion, and are useless for gathering information. Returning to the present will take time and care. Their condition generates at least one Loose End.",
          question: "I'm more likely to ask...",
          answers: [
            { text: "Where are they now?", code: "O6" },
            { text: "Where are they going?", code: "F3" }
          ]
        }
      ]
    },

    growth: {
      id: "growth",
      name: "Growth",
      tagline: "More is always better.",
      description:
        "Invulnerable heroes. Monsters galloping on a thousand arms. Growth mutates the flesh to change the future and thrives wherever there is opportunity.",
      detailTable: null,
      abilities: [
        {
          name: "I'll Cover You!",
          trigger:
            "When a nearby target would be hurt by an external force, say \"I'll cover you!\" and extend your flesh to protect them.",
          quality: "Persistence",
          success:
            "You grow rapidly around them and take the attack for them. Any hurt, Harm, or death is dealt to you instead of them.",
          bonusCondition: "On every third 3",
          bonus:
            "You armor yourself in extra layers of protective flesh. This instance of Harm is reduced by one, and any extra is applied to future Harm. (Higher numbers will create an obvious change in your physical body until it's lost to absorb the harm.)",
          failure:
            "You and the target both take the original harm. Your body grows beyond your intent and remains overgrown in an obvious way until you have at least an hour to rest and recuperate.",
          question: "I protect people because...",
          answers: [
            { text: "I want them to know who's tougher.", code: "F5" },
            { text: "They cannot protect themselves.", code: "L6" }
          ]
        },
        {
          name: "Limbs",
          trigger:
            "Expand your physical possibility with additional limbs similar to the ones you already possess.",
          quality: "Dynamism",
          success:
            "You gain reach and control far beyond typical combatants, and can easily engage any mundane or Minor Anomaly target into a stalemate.",
          bonusCondition: "For each additional 3, choose one",
          bonus:
            "• Disarm a target.\n• Engage one more target.\n• Render an engaged target unconscious.\n• Kill an unconscious target.",
          failure:
            "You become only limbs. All other features disappear and you become a conscious pile of whatever limbs you were hoping to create. You are extremely awkward and vulnerable to Harm for an hour.",
          question: "When I run into a wall, I...",
          answers: [
            { text: "Eat the wall.", code: "S13" },
            { text: "Step over the wall.", code: "G9" }
          ]
        },
        {
          name: "Eyes",
          trigger: "Open a few more eyes.",
          quality: "Professionalism",
          success: "You sprout new eyes on your body, with potent new abilities.",
          bonusCondition: "Spend 3s on types of vision (lasts 1 hour)",
          bonus:
            "1: Heat, Night, or Telescopic | 2: Fingerprint or X-Ray | 3: Reality (cuts through illusions & obfuscations) | 4: Plant Sign Language, Anomaly Tracking | 6: Weakness | 7: Future Sight",
          failure:
            "You see A Vision of the End. You receive a piece of forbidden knowledge about the end of all things, too big for your mind to comprehend. You suffer from an additional Burnout on all rolls until the end of the mission.",
          question: "Have you seen a Vision of the End?",
          answers: [
            { text: "No. Also, I like plants!", code: "G6", boxes: 3 },
            { text: "Yes.", code: "R7", boxes: 1 }
          ]
        }
      ]
    },

    gun: {
      id: "gun",
      name: "Gun",
      tagline: "It's a gun.",
      description:
        "A sentence ended. A life ended. Gun Anomalies arrive to put a stop to things. Now. In the hands of an Agent, the Gun creates punctuality, efficiency, and cleanliness.",
      detailTable: {
        title: "The Gun",
        prompt:
          "Your Anomaly is always present in physical form, but is useless to anyone else. Determine a shape for your Gun or choose one of the following forms:",
        options: [
          "Violin",
          "Deck of Cards",
          "Sword",
          "Tube of Lipstick",
          "Yo-yo",
          "Remote Control"
        ]
      },
      abilities: [
        {
          name: "Eliminate",
          trigger:
            "Remove a mundane object or person from the equation permanently. Once, they existed. Now they do not. Aim your Gun.",
          quality: "Dynamism",
          success: "The target disappears without a trace.",
          bonusCondition: "On six or more 3s",
          bonus:
            "Choose any number of targets you can see from where you're standing. They disappear without a trace.",
          failure:
            "The target is killed. An object is destroyed, a living creature dies. This fact is visible, obvious, and potentially horrifying.",
          question: "Will you remember them all? (Only you answer this question.)",
          answers: [
            { text: "No.", code: "S6" },
            { text: "Yes.", code: "T5" }
          ]
        },
        {
          name: "Quick Draw",
          trigger: "When something tries to hurt you, fire your Gun.",
          quality: "Initiative",
          success:
            "You shot first. The aggressor takes one Harm before their attack and they do not succeed at hurting you.",
          bonusCondition: "For each additional 3",
          bonus:
            "You may choose an additional target to Harm or Eliminate a target you've already Harmed with this ability.",
          failure:
            "You misfire. Something or someone important to you is damaged, and the original attack against you proceeds as planned.",
          question: "I shoot...",
          answers: [
            { text: "Carefully.", code: "G4" },
            { text: "Immediately.", code: "A12" }
          ]
        },
        {
          name: "Open Carry",
          trigger:
            "The threat of your Gun is so great that even the mundane can sense it. Make your options clear.",
          quality: "Presence",
          success:
            "A target you are focusing on is intimidated enough to do what you want. However, the GM chooses one consequence: Remember your face • Contact the authorities • React with extreme fear • Seek retribution.",
          bonusCondition: "For each additional 3",
          bonus:
            "You may either remove an option from the possible consequences or add an additional target. (e.g. six 3s = no consequences & 2 targets, or 5 targets & all potential consequences.)",
          failure:
            "The target is unafraid. They become immune to all effects of your Gun, and will likely retaliate in immediate and dangerous ways.",
          question: "Friends are...",
          answers: [
            { text: "Everywhere, if you know how to look.", code: "D6" },
            { text: "Enemies I haven't made yet.", code: "W11" }
          ]
        }
      ]
    },

    dream: {
      id: "dream",
      name: "Dream",
      tagline: "Don't worry. It's not real.",
      description:
        "Monsters at the foot of the bed. Your face in a movie never filmed. Dream Anomalies decide if you want to wake up, and then choose whether you do.",
      detailTable: null,
      abilities: [
        {
          name: "Nightmare",
          trigger:
            "Project yourself into something larger-than-life. Pick a mind and wrap its shadow around yourself.",
          quality: "Presence",
          success:
            "You may adopt an illusory form and appear as that form to your target. The form can be terrifying, beautiful, or mundane—and they believe it's your true form.",
          bonusCondition: "On every third 3",
          bonus:
            "Ask the player controlling the target to tell you one of the following before you take this form:\n• Their worst fear\n• Their greatest goal\n• Their most secret desire",
          failure:
            "Your true identity is emblazoned onto their mind—by night they will dream about you, by day they will think about you. For today, though, maybe nothing will happen.",
          question: "I tend to imagine...",
          answers: [
            { text: "The best case scenario.", code: "D1" },
            { text: "The worst possible outcome.", code: "R13" }
          ]
        },
        {
          name: "Naptime",
          trigger: "Blow a pinch of sand onto a target.",
          quality: "Subtlety",
          success:
            "You send the target into a sudden sleep. They'll have pleasant dreams and think they nodded off on their own after they wake up in a few minutes.",
          bonusCondition: "For each additional 3, choose one",
          bonus:
            "• Add an additional target to this effect.\n• The effect lasts an additional hour.",
          failure:
            "Another target, an ally or perhaps even yourself, falls asleep instead. The fickle sand swirls in obvious ways, and the original target sees what you've done.",
          question: "My favorite dreams...",
          answers: [
            { text: "Recur.", code: "D8" },
            { text: "Are completely unexpected.", code: "S1" }
          ]
        },
        {
          name: "Site Visit",
          trigger:
            "Imagination is real enough. Step into a painting, photograph, video, novel, or other piece of art.",
          quality: "Attentiveness",
          success:
            "You and any nearby allies you choose enter the world depicted. While inside you may manipulate objects, converse with people, and see from perspectives not featured in the original frame.",
          bonusCondition: "On every third 3, choose one",
          bonus:
            "• You and your allies change appearances to fit in with the art.\n• When you leave, this piece of art is returned to its original condition.",
          failure:
            "You forget how to hide your tracks. Opportunistic characters from nearby art can follow you and enter Reality on their own.",
          question: "When I finish a story, I often wish I could...",
          answers: [
            { text: "Spend more time with the characters.", code: "P8" },
            { text: "Share the lesson with someone who needs it.", code: "M4" }
          ]
        }
      ]
    },

    manifold: {
      id: "manifold",
      name: "Manifold",
      tagline: "Straight ahead. Can't miss it.",
      description:
        "Labyrinths with no solution. Road trips finished in a blink. Manifold Anomalies consider space a suggestion, and physics one of space's boring friends.",
      detailTable: null,
      abilities: [
        {
          name: "I Know a Shortcut!",
          trigger:
            "When you want to get somewhere in a hurry, say \"I know a shortcut!\" and describe a short path to the discussed location.",
          quality: "Initiative",
          success:
            "Your directions are correct, no matter how impossible, for yourself. This shortcut disappears once it has been used.",
          bonusCondition: "For each additional 3",
          bonus:
            "An additional person may use your shortcut before it disappears.",
          failure:
            "Your shortcut leads somewhere very inconvenient instead of the desired location, and it is persistent and visible to everyone on both ends.",
          question: "The world is...",
          answers: [
            { text: "As I see it.", code: "F9" },
            { text: "As I make it.", code: "S16" }
          ]
        },
        {
          name: "Just Keep Walking...",
          trigger:
            "When you give someone directions, are fleeing from a pursuer, or know where someone is going, tie a knot to trap them in a maze or endless hallway.",
          quality: "Persistence",
          success:
            "You trap them in a complex, repeating path of your own design. They cannot exit until you make another roll.",
          bonusCondition: "For each additional 3",
          bonus:
            "You may trap an additional target or make the maze last for additional rolls past the first.",
          failure:
            "You speed them immediately along to their destination—they reach their target, or catch you, immediately.",
          question: "I spend time with people...",
          answers: [
            { text: "I want to understand.", code: "A5" },
            { text: "Who are already like me.", code: "M9" }
          ]
        },
        {
          name: "Gyre the Gimbal",
          trigger: "Adjust your balance.",
          quality: "Professionalism",
          success:
            "You change the orientation of gravity up to 90 degrees in a direction of your choosing. If you're in a room, it affects only that room. If you're outside, it affects everything within about 30 yards. This effect lasts until you make another roll.",
          bonusCondition: "For each additional 3, choose one",
          bonus:
            "• The change doesn't affect a single target, such as yourself.\n• The range is infinite for a single target.\n• Gravity for a single target is rotated further than 90 degrees.",
          failure:
            "You become unmoored from gravity. For at least an hour your body acts as if it is in a zero gravity environment. Anyone who sees this will become a Loose End.",
          question: "When in crisis, I...",
          answers: [
            { text: "Fly.", code: "P6" },
            { text: "Fight.", code: "S18" }
          ]
        }
      ]
    },

    absence: {
      id: "absence",
      name: "Absence",
      tagline: "And when they turned around...",
      description:
        "Swings swaying gently with no rider. Successful escapes from impenetrable prisons. Wherever there is something to the nothing, there is Absence.",
      detailTable: null,
      abilities: [
        {
          name: "Missed!",
          trigger:
            "They never seem to know where you are. When something might touch or hurt you, say \"Missed!\"",
          quality: "Duplicity",
          success:
            "You were always somewhere else nearby—perhaps behind or on top of whatever tried to touch you.",
          bonusCondition: "For each additional 3",
          bonus:
            "Another willing, nearby target may be moved with you to the new location.",
          failure:
            "The target moves instead—to hurt another, to an angle that deals additional Harm, or to a very inconvenient place.",
          question: "In an argument, I'll win by...",
          answers: [
            { text: "Identifying gaps in logic.", code: "I2" },
            { text: "Never backing down.", code: "M10" }
          ]
        },
        {
          name: "Negatives",
          trigger: "Inspect the place where something once was.",
          quality: "Attentiveness",
          success:
            "You can see the lost history of the place you're inspecting. If a note was removed, you know what it read—if an object was stolen, you know what it was and how it left.",
          bonusCondition: "On every third 3",
          bonus:
            "You may say one sentence about what is lost, and that sentence is true.",
          failure:
            "There's too much loss. You become overwhelmed by the history of the location you're in, and receive one Harm—in addition to any Loose Ends caused by your visible, painful reaction.",
          question: "To fill empty space, I tend to...",
          answers: [
            { text: "Make conversation.", code: "W5" },
            { text: "Take up more of it.", code: "C6" }
          ]
        },
        {
          name: "Unbound",
          trigger:
            "If something is in your way or holding you back, relax your body.",
          quality: "Subtlety",
          success:
            "You pass directly through it. You become intangible and can move easily through walls, chains, and other obstructions for one hour.",
          bonusCondition: "On every third 3, choose one",
          bonus:
            "• You become invisible\n• You become inaudible\n• You become unmemorable to one observer\n• You bring one person with you any time you pass through an obstacle while using this ability.",
          failure:
            "You lose control of your physical form and become unstable. You are unable to feel, hold, or interact with physical objects, but can still be Harmed for the remainder of the mission or until you die, whichever comes first.",
          question: "I'd rather be...",
          answers: [
            { text: "The distraction.", code: "U3" },
            { text: "Undercover.", code: "O3" }
          ]
        }
      ]
    }
  };

  const REALITIES = {
    caretaker: {
      id: "caretaker",
      name: "Caretaker",
      tagline: "Without you, they're hopeless.",
      description:
        "Caretaker Agents have a deep bond with a Dependent who travels with them, learning and growing as they work. Fragile and precious, their Dependent fills them with resilience, resourcefulness, and patience.",
      detailTable: {
        title: "Dependent",
        prompt:
          "Decide what your Dependent is (shared character portrayed by you or GM; as long as your Life Insurance Policy is active, your Dependent enjoys its benefits):",
        options: ["Baby", "Animal", "Nascent A.I.", "Alien"]
      },
      triggerTitle: "Needy",
      triggerText:
        "The GM may use Reality Trigger to put your Dependent in need of attention. If you ignore it, your Dependent will throw a fit now and take your time later: the Relationship who has the least camaraderie with your Dependent loses one Connection.\n\nIf you make your Dependent fix something on their own, hurt them, or place them under anyone else's supervision, mark the next empty box in your 4-box \"Independent\" track. When this happens while all boxes are marked, or they mature beyond your control, your Dependent no longer depends on you and you must choose a new Reality.",
      trackName: "Independent",
      burnoutTitle: "It's Your Favorite!",
      burnoutText:
        "When you are doing something that will entertain your Dependent, ignore all Burnout.",
      onboardingQuestions: [
        "What is your favorite memory?",
        "What quality of yours do you hope to never teach your Dependent?",
        "Where is your dream vacation destination?"
      ],
      relationshipMatrix: [
        {
          prompt: "Who would gain custody of your dependent if you were gone?",
          examples: "Romantic Partner, Parent, Weapons Manufacturer"
        },
        {
          prompt: "Who misses the freedom you used to have?",
          examples: "College Friend, Your Child, Bowling Team"
        },
        {
          prompt: "Who is your Dependent always excited to spend time with?",
          examples: "Ex-Husband, Teen Heartthrob, Zookeeper"
        }
      ]
    },

    overbooked: {
      id: "overbooked",
      name: "Overbooked",
      tagline: "No such thing as too much to do.",
      description:
        "Overbooked Agents keep another job in the mundane world, out of pride or necessity. Straddling two full calendars, they can't afford failure on their journey to have it all.",
      detailTable: {
        title: "Vocation",
        prompt: "Decide what kind of Vocation you have:",
        options: [
          "Journalist",
          "Public Defender",
          "Tutor",
          "Sculptor's Assistant"
        ]
      },
      triggerTitle: "Work Phone",
      triggerText:
        "You have a smartphone specifically dedicated to your Vocation. The GM may use Reality Trigger to have one of your Relationships call this phone at any time. If you ignore it, that Relationship loses one Connection.\n\nIf you fail to do the necessary duties of your Vocation, or lose your phone, mark the next empty box in your 4-box \"Something Gives\" track. When this happens while all boxes are marked, your Vocation is irrevocably ended. If ended this way or through any other means, you must choose a new Reality.",
      trackName: "Something Gives",
      burnoutTitle: "Threading the Needle",
      burnoutText:
        "When you are doing something that counts as work or practice for your Vocation, ignore all Burnout.",
      onboardingQuestions: [
        "What is the most difficult decision you've ever made?",
        "What terrible thing will happen if you give up your responsibilities?",
        "How do you celebrate victories?"
      ],
      relationshipMatrix: [
        {
          prompt: "Who is your other boss?",
          examples: "Fast Food Manager, Thesis Advisor, Instagram-Famous Dog"
        },
        {
          prompt: "Who cares the most about your health?",
          examples: "Newsstand Operator, Parent, Neighbor"
        },
        {
          prompt: "Who are you in charge of?",
          examples: "Gallery Assistant, I.T. Intern, Rambunctious Child"
        }
      ]
    },

    pursued: {
      id: "pursued",
      name: "Pursued",
      tagline: "They know what you are. Soon they'll know where, too.",
      description:
        "The Pursued is hiding from their past. Innocent or guilty, noble or tragic, they live in constant vigilance—light on their feet, thoughtful of their words, and flexible in their morals.",
      detailTable: {
        title: "Dark Past",
        prompt:
          "Your co-workers do not know your history. Choose a category and tell the details privately to the GM:",
        options: [
          "Criminal — Hiding from your own crimes, wanted by law enforcement or victims",
          "Hunted — Someone or something is targeting you; your only recourse is to hide",
          "Quick Errand — Responsibilities grew too hard; people who counted on you are still looking"
        ]
      },
      triggerTitle: "On Your Trail",
      triggerText:
        "The GM may use Reality Trigger to highlight a person who recognizes you and will report back to those looking for you. If you do not take time to put them off your scent, they go rooting around in your private life: the Relationship who knows the least about you loses one Connection and will ask difficult questions during your next scene.\n\nIf you reveal your new identity or location to people who would recognize you, mark the next empty box on your 4-box \"Caught\" track. When this happens while all boxes are marked, your past catches up to you. When it does, through this effect or otherwise, you must choose another Reality.",
      trackName: "Caught",
      burnoutTitle: "Wasn't Me",
      burnoutText:
        "When you're doing something that will cover your tracks, ignore all Burnout.",
      onboardingQuestions: [
        "What do you miss the most from your old life?",
        "When do you feel the most powerful?",
        "If you were to run a charitable organization, what cause would it champion?"
      ],
      relationshipMatrix: [
        {
          prompt: "Who knows about your pursuer?",
          examples: "Employer, Sibling, Fellow Target"
        },
        {
          prompt: "Who would be most hurt to find out the truth?",
          examples: "Cover Boyfriend, Elderly Landlord, Child"
        },
        {
          prompt: "Who is obsessed with the new you?",
          examples: "Skateboarding Teen, Crushing Neighbor, Modeling Agent"
        }
      ]
    },

    star: {
      id: "star",
      name: "Star",
      tagline: "On the rise...for now.",
      description:
        "Through talent, abilities, or innate charisma, Star Agents effortlessly command affection and adoration. Legions of fans open doors—and create endless Loose End liabilities.",
      detailTable: {
        title: "It Factor",
        prompt: "Decide what made you famous:",
        options: ["Actor", "Novelist", "Business Guru", "Musician"]
      },
      triggerTitle: "Your Biggest Fan",
      triggerText:
        "You have fans everywhere, and all of them want a chance to talk to you. The GM may use Reality Trigger to have someone recognize you and become desperate for your attention. If you ignore them, they make a scene now and complain online later: the Relationship that would lose the most if you fell from fame loses one Connection.\n\nIf you do something to damage your reputation, mark the next empty box in your 4-box \"Fallen\" track. When full—or when you give up on your goals—your rise to stardom is finished and you must choose a new Reality.",
      trackName: "Fallen",
      burnoutTitle: "Eat It Up",
      burnoutText:
        "When you are doing something that will assert your superiority or prove your worth, ignore all Burnout.",
      onboardingQuestions: [
        "Who is your personal idol?",
        "What will you be forced to return to if you lose the spotlight?",
        "What animal do you feel best represents you?"
      ],
      relationshipMatrix: [
        {
          prompt: "Who is your manager?",
          examples: "Stage Mom, Talent Agent, Chief of Staff"
        },
        {
          prompt: "Who is your biggest rival?",
          examples: "Looks Just Like You, Everyone Likes Them More, Famous Ex"
        },
        {
          prompt: "Who remains from your former life?",
          examples: "Former Duet Partner, High School Sweetheart, Dance Teacher"
        }
      ]
    },

    struggling: {
      id: "struggling",
      name: "Struggling",
      tagline: "Between a rock, and a rock, and another rock, and another",
      description:
        "Saddled with great debt, continuous expense, or lack of income, ends never quite meet for the Struggling Agent. They take more shifts, work longer hours, and haggle out of necessity.",
      detailTable: {
        title: "Cause of Debt",
        prompt: "Decide what got you into this situation:",
        options: [
          "Student Loans",
          "Healthcare Bills",
          "Fell For a Scam",
          "Someone Needs it More"
        ]
      },
      triggerTitle: "Fly in Your Wallet",
      triggerText:
        "The Struggling never has enough money, and the world is expensive. The GM may use Reality Trigger to make something you're obligated to pay (taxi fare, cover charge, etc.) cost more than you can afford. If you do not find a way to escape payment, you'll have to borrow from a friend: one of your Relationships, chosen by you, loses one Connection.\n\nIf you gain a large sum of money, your debts come calling and it quickly disappears. Mark the next empty box on your 4-box \"Back to Zero\" track. When this happens while all four boxes are marked, or you find a way to permanently escape your responsibilities, you must choose a new Reality.",
      trackName: "Back to Zero",
      burnoutTitle: "Not a Penny More",
      burnoutText:
        "When you are doing something that will get you a good deal, ignore all Burnout.",
      onboardingQuestions: [
        "What is the most expensive thing you wish you could buy?",
        "What will you never get back?",
        "What is the first piece of visual art you fell in love with?"
      ],
      relationshipMatrix: [
        {
          prompt: "Who do you rely on for shelter?",
          examples: "Parent, Carnival Strongman, Office Manager"
        },
        {
          prompt: "Who do you owe the most money to?",
          examples: "Landlord, Loan Shark, Wealthy Friend"
        },
        {
          prompt: "For whom do you most want to get it together?",
          examples: "Ex-Wife, Nephew, Delivery Driver"
        }
      ]
    },

    newborn: {
      id: "newborn",
      name: "Newborn",
      tagline: "Met any blue fairies lately?",
      description:
        "Whether freshly hatched, recently booted up, or simply new to our world, Newborn Agents are unfamiliar with modern life and experience every mundane miracle for the very first time.",
      detailTable: null,
      triggerTitle: "Still Learning",
      triggerText:
        "The GM may use Reality Trigger to have you forget—or never have known—how to do a common everyday activity (open a door, operate a toaster, fire a gun, say the word \"earwax,\" etc.). You cannot do it right now, and need to seek assistance or an alternative path. If you do not, the embarrassment sends you retreating: the Relationship whose opinion you value the most loses one Connection.\n\nIf you change something about yourself to fit in to the world, mark the next empty box on your 4-box \"Self-Made\" track. When this happens while all four boxes are marked, or you find a way to permanently escape your responsibilities, you must choose a new Reality.",
      trackName: "Self-Made",
      burnoutTitle: "Just Like Home",
      burnoutText:
        "When you are doing something that will make the world more like you, ignore all Burnout.",
      onboardingQuestions: [
        "How did you end up here?",
        "What is the last thing that made you feel completely alone?",
        "If you had an extra day in the week, how would you use it?"
      ],
      relationshipMatrix: [
        {
          prompt: "Who is your favorite teacher?",
          examples: "Bodega Owner, Precocious Child, Radio DJ"
        },
        {
          prompt: "Who relies on your unusual perspective?",
          examples: "Mechanic, CIA Handler, Your Adoptive Brother"
        },
        {
          prompt: "Who loves to take advantage of your naivete?",
          examples: "Casino Owner, Evil Child, Prank Show Host"
        }
      ]
    },

    romantic: {
      id: "romantic",
      name: "Romantic",
      tagline: "Try to keep them hating the game.",
      description:
        "The Romantic falls in love extremely easily, constantly building a complicated web from their charm—whether seeking new conquests, accidentally alluring, or putting heart before head.",
      detailTable: {
        title: "Always Gets You",
        prompt: "Decide what you first notice in people:",
        options: ["Eyes", "Talent", "Fashion", "Ennui"]
      },
      triggerTitle: "Oh No, They're Hot",
      triggerText:
        "You cannot ignore when an opportunity strikes. The GM may use Reality Trigger to have you notice A Vibe (genuine or entirely imagined). If you don't shoot your shot, you dwell on the missed connection and struggle to be present: the Relationship you're closest to something real with loses 1 Connection.\n\nEach time an existing relationship gets in the way of a new one, mark the next empty box on your 4-box \"Settled\" track. When this happens while all four boxes are full, you know what you're looking for and might have already found it. You must choose a new Reality.",
      trackName: "Settled",
      burnoutTitle: "That's Right, I'm Hot",
      burnoutText:
        "Whenever you're doing something that will make you look more attractive or sympathetic, ignore all Burnout.",
      onboardingQuestions: [
        "What's the most appealing trait in a person?",
        "What about you are you hoping no one gets deep enough to see?",
        "What three things would you bring with you to a deserted island?"
      ],
      relationshipMatrix: [
        {
          prompt: "Who is your longest-term situationship?",
          examples:
            "Weekly Grindr Hookup, Best Friend's Girlfriend's Best Friend, That One Person At All The Same Weddings"
        },
        {
          prompt: "Who has never, ever found you attractive?",
          examples: "Personal Trainer, Boss, Bestie from Middle School"
        },
        {
          prompt: "Who are you oblivious to the romantic possibilities with?",
          examples: "Thoughtful Bartender, Shoulder You Cry On, Ghost in Your House"
        }
      ]
    },

    backbone: {
      id: "backbone",
      name: "Backbone",
      tagline: "If only it were lonely at the top.",
      description:
        "Whether a book club or a political dynasty, Backbone Agents are in charge of an organization of at least ten dedicated members who meet weekly and aid them on organization business.",
      detailTable: {
        title: "Organization",
        prompt:
          "You lead an organization in town (at least 10 members, meets weekly; members will aid you and never openly defy you if you're clearly on organization business):",
        options: [
          "Crime Family",
          "Religious Sect",
          "Gaming Club",
          "Independent Store"
        ]
      },
      triggerTitle: "Endless Responsibility",
      triggerText:
        "The GM may use Reality Trigger to have one of your organization's members approach you with a need at any time. If you ignore or avoid them, you look bad to your organization and those who know it: a Relationship chosen by the player of your successor loses one Connection.\n\nIf you break your Organization's rules or embarrass the other members, mark the next empty box on your 4-box \"Ousted\" track. When this happens while all boxes are marked, or when you abdicate your position, your successor takes over the organization. You must choose a new Reality.",
      trackName: "Ousted",
      burnoutTitle: "Here's My Card",
      burnoutText:
        "When you are doing something that will increase the influence of your Organization, ignore all Burnout.",
      onboardingQuestions: [
        "What is the greatest thing that someone else has done for you?",
        "How do you react to unsolicited criticism?",
        "What's your favorite karaoke song?"
      ],
      relationshipMatrix: [
        {
          prompt: "Who is your successor?",
          examples: "Sibling, Scheming Lieutenant, Beloved Orphan"
        },
        {
          prompt: "Who threatens your organization's continued existence?",
          examples: "Rival Organization, Local Politician, Bad Apple"
        },
        {
          prompt: "Who can never even remember your organization's name?",
          examples: "School Principal, Spouse, Climbing Instructor"
        }
      ]
    },

    creature: {
      id: "creature",
      name: "Creature",
      tagline: "How do you do, fellow humans?",
      description:
        "Whether vampire, robot, or mutated turtle, Creature Agents left the fringes of society to live among normal people under an assumed identity—perpetually one misstep from discovery.",
      detailTable: null,
      triggerTitle: "Yes Right Now",
      triggerText:
        "Your true self has needs that others may understand but could never share. The GM may use Reality Trigger to have one of these urges bubble to the surface of your consciousness. If you ignore it, the willpower spent causes you to struggle to communicate: the Relationship who most believes your disguise loses one Connection.\n\nIf the truth about yourself is confessed or exposed to someone, mark the next empty box on your 4-box \"Revealed\" track. When this happens while all boxes are marked, or you are exposed publicly in a way that can't be undone, your disguise no longer functions. If you can continue to work you must choose a new Reality.",
      trackName: "Revealed",
      burnoutTitle: "Crushing It",
      burnoutText:
        "When you are doing something that will make you seem less interesting, ignore all Burnout.",
      onboardingQuestions: [
        "What made you decide on a life in a different world?",
        "What is the worst thing that could happen to your friends if you let down your guard?",
        "What is your favorite idiom?"
      ],
      relationshipMatrix: [
        {
          prompt: "Who came from the same place you did?",
          examples: "Local Meteorologist, Bus Driver, Your Creator"
        },
        {
          prompt: "Who taught you how to hide among regular people?",
          examples: "Religious Leader, G.E.D. Proctor, Gas Station Attendant"
        },
        {
          prompt: "Who do you wish to teach more about your first life?",
          examples:
            "Neighbor's Kid, Unscrupulous Real Estate Developer, Mail Carrier"
        }
      ]
    }
  };

  const COMPETENCIES = {
    pr: {
      id: "pr",
      name: "PR",
      fullName: "Public Relations",
      tagline: "Please refrain from any future private relations.",
      approvedPhrase: "A crisis is just a gala you haven't thrown yet!",
      description:
        "Public Relations Agents explain away Anomalous effects and steer concerned onlookers to the correct conclusions—using truth as a weapon and doubt as a shield.",
      detailTable: null,
      primeDirectiveTitle: "Keep everything above board.",
      primeDirectiveOptions: ["Each time you lie, receive 1 Demerit."],
      sanctionedBehaviors: [
        "Create a distraction.",
        "Give a great excuse.",
        "Ensure they will never speak of this again."
      ],
      initialRequisition: {
        name: "Printing Press Release",
        code: "Initial Requisition (PR)",
        effect:
          "This ancient, unwieldy printing press is kept in an old recreation room on an unused floor in your Agency headquarters. Once each mission, you may use the press to print a story which is then immediately published across all major local publications. If you're on the go, you can send your story to the others in your department to run it through the press."
      },
      assessment: [
        {
          q: "In the face of a problem, I will...",
          options: [
            { text: "Smile until it goes away.", quality: "Presence", amount: 3 },
            {
              text: "Create a problem for the problem.",
              quality: "Persistence",
              amount: 3
            }
          ]
        },
        {
          q: "When someone I care about believes an incorrect truth, I will...",
          options: [
            {
              text: "Provide them an alternative possibility.",
              quality: "Duplicity",
              amount: 3
            },
            {
              text: "Support their lie to the bitter end.",
              quality: "Empathy",
              amount: 3
            }
          ]
        },
        {
          q: "A coworker has been murdered! I am...",
          options: [
            { text: "The murderer.", quality: "Initiative", amount: 3 },
            { text: "Due for a promotion.", quality: "Subtlety", amount: 3 }
          ]
        }
      ]
    },

    rd: {
      id: "rd",
      name: "R&D",
      fullName: "Research & Development",
      tagline: "Give the people what they want.",
      approvedPhrase:
        "I had spaghetti walls put up; I was tired of all the throwing.",
      description:
        "R&D Agents design the future of the world and uncover the secrets of the universe. Means don't need justification, and knowledge is its own reward.",
      detailTable: null,
      primeDirectiveTitle: "Out with the old.",
      primeDirectiveOptions: [
        "Each time you do the same thing twice, receive 1 Demerit."
      ],
      sanctionedBehaviors: [
        "Uncover what someone really needs.",
        "Reinvent the wheel.",
        "Change someone's life. Permanently."
      ],
      initialRequisition: {
        name: "Rubber Duck",
        code: "Initial Requisition (R&D)",
        effect:
          "The squeaker within this bath toy foretells great possibility. Once per mission, you may describe an outcome to this pocket-sized duck toy. The toy will speak back: your GM will tell you the 3 steps you must take to achieve that outcome. Any outcome you request becomes possible, no matter how improbable it seems. If you ask the Rubber Duck about Anomalies directly, it will melt into a useless lump instead."
      },
      assessment: [
        {
          q: "If at first you don't succeed...",
          options: [
            {
              text: "Never let them see you cry.",
              quality: "Professionalism",
              amount: 3
            },
            {
              text: "Try try try try try try try.",
              quality: "Persistence",
              amount: 3
            }
          ]
        },
        {
          q: "When I'm solving an equation and the conclusion seems impossible, I...",
          options: [
            {
              text: "Remind myself it's natural to make mistakes.",
              quality: "Empathy",
              amount: 3
            },
            {
              text: "Eliminate all other possibilities.",
              quality: "Dynamism",
              amount: 3
            }
          ]
        },
        {
          q: "I've been framed! I defend myself by...",
          options: [
            {
              text: "Destroying all incriminating evidence.",
              quality: "Subtlety",
              amount: 3
            },
            {
              text: "Scapegoating a more likely suspect.",
              quality: "Attentiveness",
              amount: 3
            }
          ]
        }
      ]
    },

    barista: {
      id: "barista",
      name: "Barista",
      fullName: "Barista",
      tagline: "Order up!",
      approvedPhrase:
        "You can talk to me anytime, before or after your coffee.",
      description:
        "Baristas prime society's pump, ensuring ideas, energy, and blood are all flowing in time for the opening bell—embedded wherever energy reserves are most depleted.",
      detailTable: {
        title: "House Special",
        prompt: "Choose your favorite thing to serve:",
        options: ["Espresso Drinks", "Cold Brew", "Drip Coffee", "Water"]
      },
      primeDirectiveTitle: "Keep the mood fresh.",
      primeDirectiveOptions: [
        "Each time you say someone's name correctly, receive 1 Demerit."
      ],
      sanctionedBehaviors: [
        "Make someone feel welcome.",
        "Show off your specialized knowledge.",
        "Get some blood flowing."
      ],
      initialRequisition: {
        name: "Triple Shot Glass",
        code: "Initial Requisition (Barista)",
        effect:
          "The Barista has a special shot glass from the Vault Cafe. Once each mission, if this shot glass is used when pouring espresso from any espresso machine, the resulting shot can be poured into the mouth of a dead body to return them to life for ten minutes. Whether Anomalous or Mundane, they cannot survive any amount of Harm."
      },
      assessment: [
        {
          q: "A coworker asks me to cover their shift because of a breakup. I...",
          options: [
            { text: "Cover their shift.", quality: "Empathy", amount: 3 },
            {
              text: "Get them back together.",
              quality: "Professionalism",
              amount: 3
            }
          ]
        },
        {
          q: "Someone's drink was stolen by a stranger! I handle it by...",
          options: [
            {
              text: "Pretending I didn't notice.",
              quality: "Duplicity",
              amount: 3
            },
            {
              text: "Making two of every drink ahead of time.",
              quality: "Initiative",
              amount: 3
            }
          ]
        },
        {
          q: "A customer complained about my service. I'm more likely to...",
          options: [
            { text: "Add something to the brew.", quality: "Subtlety", amount: 3 },
            { text: "Add them to the brew.", quality: "Dynamism", amount: 3 }
          ]
        }
      ]
    },

    ceo: {
      id: "ceo",
      name: "CEO",
      fullName: "CEO",
      tagline: "It's great to be in charge.",
      approvedPhrase:
        "Anyone can work overtime; only I can chip this in for par.",
      description:
        "CEO Agents choose a lane, receive rewards, and delegate consequences—placed in positions where backing down would be ruinous and self-reflection catastrophic.",
      detailTable: {
        title: "Or the Highway",
        prompt: "Choose your executive quirk:",
        options: [
          "Golf in the Office",
          "Cigars During Meetings",
          "Crying Performatively",
          "Quoting Self-Help Books"
        ]
      },
      primeDirectiveTitle: "Maintain the hierarchy.",
      primeDirectiveOptions: [
        "Each time you take an order, receive 1 Demerit."
      ],
      sanctionedBehaviors: [
        "Make someone do what you want.",
        "Enjoy one of the finer things in life.",
        "Make a necessary sacrifice."
      ],
      initialRequisition: {
        name: "Expense Account",
        code: "Initial Requisition (CEO)",
        effect:
          "This enormous accountant's ledger is rumored to contain every purchase made in the history of mankind. Once each mission, you may write that the Agency has acquired something specific in the ledger and it becomes Agency property. You may use it during this mission, but the Agency makes decisions about it going forward."
      },
      assessment: [
        {
          q: "My management style is best described as...",
          options: [
            { text: "Hands-on.", quality: "Dynamism", amount: 3 },
            {
              text: "Treating employees like family.",
              quality: "Duplicity",
              amount: 3
            }
          ]
        },
        {
          q: "I inspire my team with my...",
          options: [
            { text: "Oil Portrait.", quality: "Presence", amount: 3 },
            {
              text: "Automated out-of-office response.",
              quality: "Professionalism",
              amount: 3
            }
          ]
        },
        {
          q: "When cuts are unavoidable, I terminate the employee who...",
          options: [
            { text: "Was late most often.", quality: "Attentiveness", amount: 3 },
            { text: "Was late today.", quality: "Initiative", amount: 3 }
          ]
        }
      ]
    },

    intern: {
      id: "intern",
      name: "Intern",
      fullName: "Intern",
      tagline: "Pay is overrated.",
      approvedPhrase: "Oops!",
      description:
        "Ubiquitous as dirt and essential to every organization, Agency Interns work indiscriminately for all who demand it—understanding organizations better than anyone.",
      detailTable: null,
      primeDirectiveTitle: "They wouldn't ask if it wasn't important.",
      primeDirectiveOptions: [
        "Each time you deny a request, receive 1 Demerit."
      ],
      sanctionedBehaviors: [
        "Confidently fail.",
        "Embarrass yourself for others' benefit.",
        "Bring something screeching to a halt."
      ],
      initialRequisition: {
        name: "Inherited Nametag",
        code: "Initial Requisition (Intern)",
        effect:
          "All Interns are given an endless packet of blank nametags. Once each mission, you may write the name of someone you met today on a nametag and apply it somewhere on your person. Everyone except other Agents will treat you as the named person for as long as you keep the nametag on."
      },
      assessment: [
        {
          q: "When acquiring new skills, I am a...",
          options: [
            { text: "Visual learner.", quality: "Attentiveness", amount: 3 },
            {
              text: "Pain-consequence learner.",
              quality: "Persistence",
              amount: 3
            }
          ]
        },
        {
          q: "I've suddenly come into a large inheritance. I will definitely...",
          options: [
            {
              text: "Invest it in the Agency for mutual benefit.",
              quality: "Initiative",
              amount: 3
            },
            {
              text: "Donate it to an Agency branch in need.",
              quality: "Empathy",
              amount: 3
            }
          ]
        },
        {
          q: "My direct supervisor has been secretly committing felonies! I...",
          options: [
            {
              text: "Edit their calendar to create strong alibis.",
              quality: "Subtlety",
              amount: 3
            },
            {
              text: "Turn myself in for their crimes.",
              quality: "Presence",
              amount: 3
            }
          ]
        }
      ]
    },

    gravedigger: {
      id: "gravedigger",
      name: "Gravedigger",
      fullName: "Gravedigger",
      tagline: "Somebody's gotta do it.",
      approvedPhrase:
        "I've seen things you wouldn't imagine. Because you are probably imagining more interesting things.",
      description:
        "Unsung heroes of the night and masters of hidden spaces, Gravediggers keep the world spinning by putting things out of sight—cleanly and thoroughly.",
      detailTable: null,
      primeDirectiveTitle: "Don't dirty innocent hands.",
      primeDirectiveOptions: [
        "Each time you touch something living, receive 1 Demerit."
      ],
      sanctionedBehaviors: [
        "Dig up some dirt.",
        "Clean up a mess.",
        "Bury a problem."
      ],
      initialRequisition: {
        name: "Dracula's Coffin",
        code: "Initial Requisition (Gravedigger)",
        effect:
          "The coffin of the man himself lies deep in the vault, buried under layers of earth. You can exhume the coffin once each mission to place something inside that can fit. When the coffin is returned to the earth, whatever you placed inside never existed. All memories of it are erased, and every effect it had on the world is ascribed to other sources."
      },
      assessment: [
        {
          q: "When training new employees in my field, I emphasize...",
          options: [
            { text: "Shovel technique.", quality: "Attentiveness", amount: 3 },
            { text: "Creating demand.", quality: "Initiative", amount: 3 }
          ]
        },
        {
          q: "I'm in charge of the quarterly earnings reports. To ensure a good impression on shareholders, I...",
          options: [
            {
              text: "Repeat the presentation until I get the desired response.",
              quality: "Persistence",
              amount: 3
            },
            {
              text: "Bury the bad numbers under positive energy.",
              quality: "Presence",
              amount: 3
            }
          ]
        },
        {
          q: "I handle my higher-than-average knowledge of humanity's infinite pain by...",
          options: [
            {
              text: "Enjoying the smell of tea and other small pleasures.",
              quality: "Subtlety",
              amount: 3
            },
            {
              text: "Developing a higher-than-average knowledge of humanity's infinite joys to match.",
              quality: "Professionalism",
              amount: 3
            }
          ]
        }
      ]
    },

    reception: {
      id: "reception",
      name: "Reception",
      fullName: "Reception",
      tagline: "Right this way, please.",
      approvedPhrase: "I'll untie the ropes when you make an appointment.",
      description:
        "Guardians of the gates and interpreters of rules written in stone, Receptionists ensure nothing—neither people nor ideas—gets in or out without proper authorization.",
      detailTable: null,
      primeDirectiveTitle: "Remain ever vigilant.",
      primeDirectiveOptions: [
        "Each time you sit down, receive 1 Demerit.",
        "Each time you leave a question unanswered, receive 1 Demerit."
      ],
      sanctionedBehaviors: [
        "Interrogate someone.",
        "Commandeer belongings.",
        "Close a door forever."
      ],
      initialRequisition: {
        name: "Moebius Circuit TV",
        code: "Initial Requisition (Reception)",
        effect:
          "An endless room in the Vault made entirely of television screens. Once each mission, you may use any internet-connected device to access a feed from one of the TVs in this room. The screen shows you up to thirty minutes of footage of any moment in time from a place you've visited that day."
      },
      assessment: [
        {
          q: "A coworker of four years has never learned my name. I...",
          options: [
            {
              text: "Clearly and loudly introduce myself until they get the picture.",
              quality: "Presence",
              amount: 3
            },
            { text: "Forget theirs.", quality: "Duplicity", amount: 3 }
          ]
        },
        {
          q: "Somebody isn't who they claim to be. I verify their identity by...",
          options: [
            { text: "Interrogating them.", quality: "Persistence", amount: 3 },
            { text: "Interrogating them.", quality: "Dynamism", amount: 3 }
          ]
        },
        {
          q: "A criminal is breaking into my building while it is being evacuated due to a fire. I...",
          options: [
            {
              text: "Ensure the fire is not interrupted.",
              quality: "Professionalism",
              amount: 3
            },
            {
              text: "Recognize them as first responders and let them through.",
              quality: "Attentiveness",
              amount: 3
            }
          ]
        }
      ]
    },

    hotline: {
      id: "hotline",
      name: "Hotline",
      fullName: "Hotline",
      tagline: "The voice on the other end.",
      approvedPhrase:
        "Your call is important to us. Your time is important to us. Everything you do, think, and are is important to us.",
      description:
        "Where many merely hear, the Hotline listens—the lighthouse guiding those navigating life's treacherous waters, fielding customer service calls from this world and many others.",
      detailTable: null,
      primeDirectiveTitle: "Never say \"unfortunately.\"",
      primeDirectiveOptions: [
        "Each time you deliver bad news, receive 1 Demerit."
      ],
      sanctionedBehaviors: [
        "Help someone unburden themselves.",
        "Take the blame for something you didn't do.",
        "Connect someone to an unexpected fate."
      ],
      initialRequisition: {
        name: "Hold Music, Vol. 1",
        code: "Initial Requisition (Hotline)",
        effect:
          "You have a powerful tape player with a built-in speaker and one tape of bland, cheerful music. Once each mission, you can press play to immediately transport you and any nearby allies to a perfectly safe waiting room for up to one hour. When you return, all affected can place themselves anywhere in the room they left and no time has passed in the world around you."
      },
      assessment: [
        {
          q: "A customer has a problem I have been unable to fix in my own life. I...",
          options: [
            {
              text: "Share the approaches that have failed, to save them time.",
              quality: "Empathy",
              amount: 3
            },
            {
              text: "Assure them we can find a solution together.",
              quality: "Duplicity",
              amount: 3
            }
          ]
        },
        {
          q: "A customer has a broken product and a convincing story. I...",
          options: [
            {
              text: "Pull every string necessary to get their refund.",
              quality: "Persistence",
              amount: 3
            },
            {
              text: "Make it clear that all sales are final.",
              quality: "Dynamism",
              amount: 3
            }
          ]
        },
        {
          q: "A customer's call disconnected. I...",
          options: [
            {
              text: "Call them back and submit an error report to IT.",
              quality: "Professionalism",
              amount: 3
            },
            {
              text: "Complete the call without them.",
              quality: "Presence",
              amount: 3
            }
          ]
        }
      ]
    },

    clown: {
      id: "clown",
      name: "Clown",
      fullName: "Clown",
      tagline: "Honk.",
      approvedPhrase:
        "I understand you're going through a lot right now, but I need you to take a moment to please consider: honk.",
      description:
        "The Agency's angels of mercy, providing laughter to distract the masses from worry, fear, and doubt—and preventing Anomalies that mirror those emotions.",
      detailTable: {
        title: "Watch This!",
        prompt: "Choose your hidden talent:",
        options: ["Juggling", "Pratfalls", "Swallowing Fire", "Miming"]
      },
      primeDirectiveTitle: "Keep them laughing.",
      primeDirectiveOptions: [
        "Each time you talk about feelings, receive 1 Demerit."
      ],
      sanctionedBehaviors: [
        "Put on a show.",
        "Expose an embarrassing truth.",
        "Demand a smile."
      ],
      initialRequisition: {
        name: "The Fool's Cap",
        code: "Initial Requisition (Clown)",
        effect:
          "Once each mission, you may don the Fool's Cap given to all Agency Clowns. For one minute, anything you do inspires laughter and enjoyment, no matter the action. Following this minute, mundane viewers will remember all actions you took fondly. This does not protect you from later viewers of the consequences."
      },
      assessment: [
        {
          q: "When I catch a thief making off with my balloon animals, I...",
          options: [
            {
              text: "Teach them to make their own.",
              quality: "Empathy",
              amount: 3
            },
            {
              text: "Show them balloons aren't the only thing I can tie into novel shapes.",
              quality: "Dynamism",
              amount: 3
            }
          ]
        },
        {
          q: "My car holds...",
          options: [
            {
              text: "A regular number of people.",
              quality: "Duplicity",
              amount: 3
            },
            {
              text: "Everyone who needs a ride.",
              quality: "Persistence",
              amount: 3
            }
          ]
        },
        {
          q: "Finish this sentence: \"But doctor...\"",
          options: [
            { text: "I'm the doctor!", quality: "Presence", amount: 3 },
            {
              text: "I saw what happened to Pagliacci. The chaos. The carnage. The wars that followed. I would appreciate a more effective medical prescription.",
              quality: "Professionalism",
              amount: 3
            }
          ]
        }
      ]
    }
  };

  /* Work/Life Balance 30-box track definitions (1-indexed positions 1..30)
     Top row: 1..15 (left to right)
     Bottom row: 16..30 (right to left, so index 16 is under 15, index 30 is under 1) */
  const WLB_TRACKS = {
    competency: {
      name: "Competency",
      color: "red",
      codes: {
        3: "A3",
        6: "D4",
        9: "G3",
        12: "J3",
        15: "N3",
        18: "Q3",
        21: "T3",
        24: "W8",
        27: "Y2"
      },
      standings: [
        { min: 0, max: 2, label: "Trainee" },
        { min: 3, max: 5, label: "Associate" },
        { min: 6, max: 8, label: "Sr. Associate" },
        { min: 9, max: 11, label: "Assistant Director" },
        { min: 12, max: 14, label: "Director" },
        { min: 15, max: 17, label: "Regional Director" },
        { min: 18, max: 20, label: "Vice President" },
        { min: 21, max: 23, label: "Senior VP" },
        { min: 24, max: 26, label: "Executive VP" },
        { min: 27, max: 30, label: "Chair" }
      ],
      topLabels: [
        { start: 1, span: 2, text: "TRAINEE" },
        { start: 3, span: 3, text: "ASSOCIATE" },
        { start: 6, span: 3, text: "SR. ASSOCIATE" },
        { start: 9, span: 3, text: "ASSISTANT DIRECTOR" },
        { start: 12, span: 3, text: "DIRECTOR" },
        { start: 15, span: 1, text: "REG. DIR. ↴" }
      ],
      bottomLabels: [
        { start: 1, span: 4, text: "CHAIR" },
        { start: 5, span: 3, text: "EXECUTIVE VP" },
        { start: 8, span: 3, text: "SENIOR VP" },
        { start: 11, span: 3, text: "VICE PRESIDENT" },
        { start: 14, span: 2, text: "REGIONAL DIRECTOR" }
      ],
      ruleLeft:
        "Each time you mark a box in your Competency track, increase your Maximum Quality Assurances by 1 in any Quality, up to a maximum of 9. Then, gain 3 Commendations.",
      ruleRight:
        "When you receive Mission MVP, mark 1 box in your Competency track without striking one out from the other tracks."
    },
    reality: {
      name: "Reality",
      color: "yellow",
      codes: {
        1: "C4",
        4: "L11",
        8: "E2",
        10: "O4",
        14: "T6",
        16: "V2",
        20: "X3",
        22: "H5",
        26: "E3"
      },
      ruleLeft:
        "Each time you mark a box in your Reality track, increase your Connection with any Relationship by 1, then repeat for each Networked Relationship.",
      ruleRight:
        "When you receive neither Mission MVP nor Probation, you may increase your Connection with any Relationship by 1."
    },
    anomaly: {
      name: "Anomaly",
      color: "blue",
      codes: {
        1: "H4",
        2: "H3",
        5: "U2",
        7: "X2",
        11: "N1",
        13: "Q2",
        17: "L10",
        19: "G8",
        23: "A7"
      },
      ruleLeft:
        "Each time you mark a box in your Anomaly track, pick one:\n▸ Practice: Mark Practiced on any Anomaly Ability.\n▸ Be Known: Erase Practiced from an Anomaly ability and ask your team that ability's question. Mark the track of the answer that gets the most votes, then receive any unlocked Abilities.\n(I can teach you what all this means if you spend 1 time to go to H4!)",
      ruleRight:
        "When you receive Probation, mark 1 box in your Anomaly track without striking one out from the other tracks."
    }
  };

  const GENERAL_ONBOARDING = [
    "1. How did you come in contact with your Anomaly?",
    "2. How did the Agency find you?",
    "3. Do your powers have a unique visual manifestation?",
    "4. How do you take your coffee?",
    "5. Please describe your prior work experience.",
    "6. What is your level of familiarity with Adobe, Excel, and Google Suite?",
    "7. What do you bring to the table in a collaborative work environment?"
  ];

  const CONNECTION_RULES = {
    summary:
      "When you mark a box in your Reality track, increase a Relationship's Connection by 1 (max 9). After you or your Network increases Connection with a Relationship, you have access to their Connection Bonus during your next mission.",
    network:
      "Whenever a Relationship has 9 Connection, they join your Network: you always have access to their Connection Bonus, and when you spend Time on your Reality, add +1 Connection to any other Relationship for each person in your Network.",
    loss: "If Connection drops from 1 to 0, you lose that Relationship permanently.",
    customNote:
      "The first time you gain Connection with any Relationship, you must experience that time as a scene. At the end of that scene, carefully consider this person and assign them one Connection Bonus from the list (or work with your GM and the player controlling the Relationship to determine a new Bonus if none fit or to avoid repeats)."
  };

  const CONNECTION_BONUSES = [
    {
      id: "cerebral",
      name: "Cerebral",
      description:
        "This person is always a few steps ahead. On your next mission, at any point you may call them to get a warning of danger or potential major harm before it happens."
    },
    {
      id: "compassionate",
      name: "Compassionate",
      description:
        "This person is extremely understanding, and good at relating to people. While this Bonus is active they can't become a Loose End, and if you ask them for help keeping a small group calm they have a high chance of success."
    },
    {
      id: "connected",
      name: "Connected",
      description:
        "This person knows everybody. If you need an introduction to all but the most reclusive and secretive people, they can arrange it. If you embarrass them as a result, you lose one Connection with this Relationship."
    },
    {
      id: "cursed",
      name: "Cursed",
      description:
        "Nothing ever goes right when this person is around. Once during your mission, you can ask them to politely engage with someone or something and the curse will spread to them, creating inconveniences and disruption to their day."
    },
    {
      id: "early_adopter",
      name: "Early Adopter",
      description:
        "This person has all sorts of strange gadgets. Once during your mission, you can reveal a perfectly niche device relevant to your situation that they have already given to you to borrow. If it breaks or is lost, you lose one Connection with this Relationship."
    },
    {
      id: "energizing",
      name: "Energizing",
      description:
        "By performing one of the rituals of your friendship with this person (getting drinks, playing pickup basketball, painting one another's nails, etc.) once at any point during your mission, you can recharge 3 of your spent Quality Assurances."
    },
    {
      id: "fashionable",
      name: "Fashionable",
      description:
        "This person has everything you could possibly need in their closet. If you need a change of clothes, a disguise, or an impressive outfit of some kind they will provide it quickly and easily. If you destroy or lose any of their things, you lose one Connection with this Relationship."
    },
    {
      id: "influential",
      name: "Influential",
      description:
        "Once per mission you can tell this person about an idea, trend, or opinion and they will immediately spread it through their network. After you do so, all but the most reclusive people you encounter will know about this idea and have formed an opinion about it."
    },
    {
      id: "mobile",
      name: "Mobile",
      description:
        "This person has access to an unusual mode of transit and lots of free time. They'll take you around in their vehicle or let you borrow it while this Bonus is active. If their vehicle breaks or is lost, you lose one Connection with this Relationship."
    },
    {
      id: "tough",
      name: "Tough",
      description:
        "This person, if they're nearby, can protect civilians from death or you from a single Harm 3 times before they themselves have to retreat and recover."
    },
    {
      id: "venerable",
      name: "Venerable",
      description:
        "Once during your mission, you can ask this person for advice on any interpersonal situation. They will clearly lay out the possibilities or best option, and they'll be right. Telling them too much information can still create Loose Ends."
    },
    {
      id: "well_read",
      name: "Well-Read",
      description:
        "If you need to know a piece of historical information or how something mechanical works, you can call this person once during your mission and they'll reliably know the answer. Telling them too much information can still create Loose Ends."
    }
  ];

  const UNRAVELING_TIERS = [
    {
      min: 0,
      chaos: "0",
      weather: "0",
      restriction: "Only those provided by the terms of Agency employment."
    },
    {
      min: 11,
      chaos: "5",
      weather: "1",
      restriction:
        "Agents' Relationships will spontaneously remind them of their Agency duties and the importance of reducing Loose Ends during otherwise normal conversations."
    },
    {
      min: 22,
      chaos: "10",
      weather: "2",
      restriction:
        "To receive the effects of a Triscendence, Agents must give a short speech affirming their commitment to undoing Loose Ends and Stabilizing Reality."
    },
    {
      min: 33,
      chaos: "15",
      weather: "3",
      restriction: "Agents must count (aloud or equivalent) to 3 before making any roll."
    },
    {
      min: 44,
      chaos: "20",
      weather: "4",
      restriction: "Agents are no longer eligible for MVP until the Loose Ends count drops below 44."
    },
    {
      min: 55,
      chaos: "25",
      weather: "5",
      restriction:
        'Read Agents the following: "All Agents will have their contracts terminated if the Loose End count reaches 66. If you are unable to reduce this number through Missions, you must work additional hours: strike out one box from the end of all Work-Life Balance tracks to remove 6 Loose Ends on your own."'
    },
    {
      min: 66,
      chaos: "N/A",
      weather: "N/A",
      restriction:
        "At the end of the current mission, the active Field Team is forced into retirement. They must select from among the retirement options available to them. If they have none, they are sent to the Vault. The Loose End count for this region is reduced by 11, and an additional 11 for each Agent that uses a retirement option provided by their Competency."
    },
    {
      min: 77,
      chaos: "N/A",
      weather: "N/A",
      restriction:
        "The Unraveling threatens to begin. To avoid this, the Branch's region will be removed from existence. [GO TO: W7]"
    }
  ];

  const WEATHER_EVENTS = [
    {
      num: 1,
      type: "tiered",
      a: "A light drizzle.",
      b: "Pouring rain.",
      c: "A roaring thunderstorm."
    },
    {
      num: 2,
      type: "tiered",
      a: "The Agents' new mission is an exact mission they've done before, with every detail the same. No one except for the Field Team, including the Agency, remembers that it already happened.",
      b: "The Agents' new mission is an exact mission they've done before, with every detail the same except there are 2 of every important figure (the Anomaly, relevant NPCs). No one except for the Field Team, including the Agency, remembers that it already happened. Duplicates work together to accomplish goals, they barely acknowledge each other, and are unconcerned with their existence as duplicates.",
      c: "The Agents wake up inhabiting the lives of important participants in a previous mission. They must act out the mission until their actual selves arrive to capture the Anomaly. Anything they change is changed in the original timeline of the mission. This can have ripple effects on the time since then."
    },
    {
      num: 3,
      type: "remove",
      delta: -1,
      text: "Loose End Located! Agency employees remove 1 Loose End."
    },
    {
      num: 4,
      type: "tiered",
      a: "Everyone is reluctant to leave their cars. For the duration of this mission, mundane people spend as much time as possible inside vehicles.",
      b: "As in 4a, plus: people will not willingly leave a car for any reason. Anyone forced to leave will do whatever they can to return. Anyone without a car woke up to find they have one now. Peoples' cars also include whimsical amenities such as external robot hands and a modest vertical jump.",
      c: "For the duration of this mission, everyone in the world is an anthropomorphic car. (They do not remember an alternative to this.)"
    },
    {
      num: 5,
      type: "tiered",
      a: "Guilt weighs heavily on the world. All citizens of the region around this Branch will tend toward apology and regret. Agents can remove 5 Chaos from the pool by giving a sincere apology for something they genuinely regret.",
      b: "As in 5a, plus: forgiveness is impossible. For the duration of this mission, no one may forgive.",
      c: 'Judgment is watching. Ask each Agent privately for 3 things they believe are "kind of awful for someone to do." If anyone performs one of these behaviors, they immediately die.'
    },
    {
      num: 6,
      type: "remove",
      delta: -2,
      text: "Loose End Located! Agency employees remove 2 Loose Ends."
    },
    {
      num: 7,
      type: "tiered",
      a: "Agents' Anomalous connection intensifies temporarily. During this mission, Agents can channel each others' Anomaly powers regardless of distance between them.",
      b: "Agents' Anomalies connect more deeply to the world around them. As in 7a, plus: Agents can channel their Anomalous abilities through their Relationships and use them from their perspective. Failures and other effects the ability applies to the user apply to the one who has channeled the effect.",
      c: "As in 7b, plus: for the duration of this mission, all starting Anomaly abilities in the Core Rulebook are available to every Agent."
    },
    {
      num: 8,
      type: "tiered",
      a: "Bright sunshine.",
      b: "Harsh, quickly-burning sunlight.",
      c: "The sun has shifted hues. Exposure to its light causes strange changes to living bodies."
    },
    {
      num: 9,
      type: "remove",
      delta: -3,
      text: "Loose End Located! Agency employees remove 3 Loose Ends."
    },
    {
      num: 10,
      type: "tiered",
      a: "Random thoughts throughout this region begin manifesting as Ripples. Particularly heightened thoughts or emotions can create a tiny, aggressive personification of that feeling with 1 Threat and 1 Stability.",
      b: "As in 10a, plus: Any time Chaos is spent, that many Ripples are created: recent sentences spoken at the table are personified as tiny aggressive monsters with 1 Threat and 1 Stability.",
      c: "As this mission begins, 1,000 Ripples are swarming the Region. Each one that is found and defeated is forgotten, its actions remembered only as intrusive thoughts or unlucky coincidences."
    },
    {
      num: 11,
      type: "tiered",
      a: "Agents wake up experiencing each others' lives. Their Realities and Relationships are randomly swapped for the duration of the mission.",
      b: "The first time each Agent would see a Relationship this mission, that Relationship has been replaced with a version of the Agent whose player typically plays them, with the same relationship to the Agent the relationship had.",
      c: "For the duration of this mission, all players play as a different players' Agent."
    },
    {
      num: 12,
      type: "remove",
      delta: -4,
      text: "Loose End Located! Agency employees remove 4 Loose Ends."
    },
    {
      num: 13,
      type: "single",
      delta: 0,
      text: "Bad Luck! Your General Manager character has died and must be replaced with a new one."
    },
    {
      num: 14,
      type: "tiered",
      a: 'Agents can activate "On a failure" effects on Anomaly skills at any time without rolling or generating Chaos.',
      b: 'As in 14a, plus: Each time an "On a failure" effect is activated in this way, 3 Chaos is removed from the pool.',
      c: 'As in 14b, plus: each time an "On a success" or "On a failure" effect is activated as the result of a roll, the opposite effect is activated as well.'
    },
    {
      num: 15,
      type: "remove",
      delta: -5,
      text: "Loose End Located! Agency employees remove 5 Loose Ends."
    },
    {
      num: 16,
      type: "tiered",
      a: "A bitter chill in the air.",
      b: "Snow is forming on the ground and falling, upward, to the clouds.",
      c: 'A great bird made of ice and snow, an Anomaly with the Focus "resentment of the challenges of Winter," takes up residence at the highest point in the region your Branch covers. Your region will experience unseasonable cold, wind, and deep snow until something is done about it.'
    },
    {
      num: 17,
      type: "tiered",
      a: "For the duration of this mission, people are often approached by or found in proximity of animals with traits they idealize.",
      b: "As in 17a, plus: Animals will speak to people in languages the people understand. (They are still animals.)",
      c: "The world has shifted overnight. For the duration of this mission, there are no humans or humanoid characters. Everyone in the world is a talking animal instead. (People do not remember an alternative to being talking animals.)"
    },
    {
      num: 18,
      type: "remove",
      delta: -6,
      text: "Loose End Located! Agency employees remove 6 Loose Ends."
    },
    {
      num: 19,
      type: "tiered",
      a: "One previously captured or neutralized Anomaly is recreated as a Hollow, an unstable version of the original Anomaly that will become permanent if it can kill an Agent and absorb their Resonance. The Hollow assists the Target on this mission.",
      b: "Two previously captured or neutralized Anomalies are recreated as Hollows, unstable versions of themselves that will become stable if they devour an Agent. The Hollows assist the Target on this mission.",
      c: "Three previously captured or neutralized Anomalies are recreated as Hollows, unstable versions of themselves that will become stable if they devour an Agent. The Hollows assist the Target on this mission."
    },
    {
      num: 20,
      type: "single",
      delta: 3,
      text: "Knowledge spreads. Add 3 Loose Ends."
    }
  ];

  return {
    QUALITIES,
    QUALITY_DESCRIPTIONS,
    ANOMALIES,
    REALITIES,
    COMPETENCIES,
    WLB_TRACKS,
    GENERAL_ONBOARDING,
    CONNECTION_RULES,
    CONNECTION_BONUSES,
    UNRAVELING_TIERS,
    WEATHER_EVENTS
  };
})();
