/* ============================================================================
   TRIANGLE AGENCY — PLAYWALLED DOCUMENTS (F1 – L11)
   ============================================================================ */

window.TA_PLAYWALL = window.TA_PLAYWALL || {};

Object.assign(window.TA_PLAYWALL, {
  F1: {
    code: "F1",
    title: "Fade Away",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "You can now produce an instant film camera at any time. Take a photo of an object or structure.",
    quality: "Subtlety",
    success:
      "The subject of your photo disappears gradually as they appear on the instant film. It does not experience the passage of time until you return it to the spot it left by ripping the picture in half. The empty space may be conspicuous and create Loose Ends.",
    triscendence: "You may also target a living being in the photo with this ability.",
    failure:
      "You are instead trapped in the photograph. Unlike other targets, you can speak and observe the world from the image, and use your Anomaly Abilities. You will be retrieved from the photo with some assistance from the office at the end of the mission."
  },

  F2: {
    code: "F2",
    title: "Family Business",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — permanent psychic connection with two alternate versions of yourself.",
    quality: "",
    passive:
      "You have identified two versions of yourself that are close enough to you as to effectively share a psychic connection. Create two versions of yourself (as in Your Best Self) who can now stay in this Reality, similar to Permanent Transfer. They don't create Loose Ends for staying and you retain control of them.\n\nWhenever you are on a mission, you may act as all three versions. There might be minor differences between you, but you are similar enough to typically be thinking the same thing, and making complementary choices. All three of you share Quality Assurances.\n\nAny time you talk to yourself at the table, you generate 1 Chaos."
  },

  F3: {
    code: "F3",
    title: "Feel Old Yet",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Everyone's time is limited. Remind somebody of something nostalgic from their past.",
    quality: "Duplicity",
    success:
      "The target fixates on the number of years it's been since the thing you brought up. You use this fixation to dial their mind and body forward an equal number of years. Until this effect ends, they are the person they will be at that time and can communicate and answer questions from that perspective. They consider their current situation to be an especially powerful memory. They might remember something you will do to them. Future memories of the world outside of their personal experience are very hazy.\n\nIf this effect would age the Target past their natural lifespan, it instead ages them to the final hour of their natural lifespan. This effect ends after a number of minutes equal to the number of years shifted forward, or when you roll again, whichever comes first.",
    triscendence:
      "You may implant a passion or practice in the target. For as long as they are under this effect, they gain the benefits or detriments of having engaged in that passion or practice regularly across the years they shift forward.",
    failure:
      "You turned the dial the wrong way—the target's mind and body are rewound. They become the person they were when they were first experiencing the nostalgic subject, and it takes a number of days equal to the number of years shifted (minimum one) for them to return to normal.",
    question: "I never miss a chance to...",
    questionBoxes: 3,
    answers: [
      { text: "Make a connection.", code: "A4" },
      { text: "Show I care.", code: "T4" }
    ]
  },

  F4: {
    code: "F4",
    title: "Fin",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Every ending is an exit, and you have no speed limit. Choose something to be over (a conversation, a relationship, a life).",
    quality: "Initiative",
    success:
      "Choose a description:\n• Happy Ending\n• Bittersweet Ending\n• Tragedy\n\nThe target ends immediately, in the way described, from the target's point of view. The GM decides specifically how.",
    bonusCondition: "On every third 3",
    bonus:
      "Choose one additional detail:\n• Delayed: This Ending will occur when you're gone, and will not be associated with you.\n• Gratuitous: This Ending will revel in its truth. Tragedies will be excruciating, happy endings will be truly joyous. Both will happen over an extended period of time.\n• Meaningful: This Ending will contort itself to leave a lasting impact on the people involved and anyone who views it.\n• Cliffhanger: This Ending will stir curiosity in any witnesses, and may create a legend around it.",
    failure: "Something of yours will end instead. The GM will tell you what it is, and how it does."
  },

  F5: {
    code: "F5",
    title: "Flesh Compression",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to I'll Cover You! and Harm immunities.",
    quality: "",
    passive:
      "Your body can change its density and design without changing shape, creating a layer of armor. Whenever you use I'll Cover You! the \"On every third 3\" effect occurs \"for each additional 3\" instead.\n\nIn addition, you cannot be Harmed by the following:\n• Anything that would initially deal 1 Harm\n• Extreme Heat\n• Extreme Cold\n• Immobile sharp objects (like floor spikes)\n• Handheld Blunt objects",
    question: "When I am gone...",
    questionBoxes: 3,
    answers: [
      { text: "Make me a statue.", code: "M2" },
      { text: "Bury me with my belongings.", code: "F6" }
    ]
  },

  F6: {
    code: "F6",
    title: "Flesh Domain",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "It's all you. Melt into the floor.",
    quality: "Subtlety",
    success:
      "You become everything in a room-sized space around you. You may see, hear, feel, speak, and form a body from any spot in that space. You are intimately familiar with all of its details.\n\nWhen physical Harm would be dealt anywhere in that space, you can decide to receive the Harm instead. Unless you draw attention to yourself, receive Harm for someone else, or they know to look for the almost-imperceptible fuzz on everything, you cannot be detected.",
    bonusCondition: "On every third 3",
    bonus:
      "You receive 3 Chaos to spend on the Chaos Effects Table (ask the GM for it) as if you were an Anomaly targeting something within your new self. When used in this way, the entry Expand is altered to: \"Your Flesh Domain grows by roughly the size of another room.\"\n\nIn addition, whenever Chaos is created in the space, you take 1/3 of it before it reaches the GM, rounded down. You may spend it on Chaos Effects as described above.",
    triscendence:
      "Your Flesh Domain moves with you. For the remainder of the mission, your Flesh Domain can travel at the same speed you can normally move. The Expand effect ends when you move, however, and it will have to be used again when you settle in a new place.",
    failure:
      "Your body grows in a grotesque and obvious way across and beyond the space, stretching you too thin, too fast. You die, leaving behind a living mass of flesh covering everything in the area."
  },

  F7: {
    code: "F7",
    title: "Focus Group",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Your Best Self.",
    quality: "",
    passive:
      "Whenever you use Your Best Self, you may also find 1 alternative version of each member of your Field Team as well. Announce your intention to do so before you roll; the same Triscendence and failure effects apply to them. Any abilities that affect Your Best Self also affect your Field Team's selves retrieved using this ability. If your Field Team has fewer than 3 members, you can create 2 different versions of the other member or yourself."
  },

  F8: {
    code: "F8",
    title: "Fold",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — whenever you are moving and stop, plus upgrades to Stitch and I Know a Shortcut!.",
    quality: "",
    passive:
      "If you've been somewhere before, it's always close by. Whenever you are moving, you can arrive at any other location you've ever been to when you stop. This includes all kinds of moving: running, falling, riding.\n\nNo one else comes with you. You have precise control over where you appear, but you arrive fully and obviously to anyone present and have no way to look ahead at what's there. If the location has dramatically changed and you move into a place that now has an obstruction, you will appear inside that obstruction and potentially die as a result.\n\nIn addition, you gain the following effects:\n• Stitch can now target any edge you've ever been near, even through obstructions and great distances.\n• I Know a Shortcut's \"On a success\" effect activates automatically for you at any time without needing to roll. If you roll, all 3s count toward bringing additional people along."
  },

  F9: {
    code: "F9",
    title: "Forced Perspective",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Objects are closer than they appear. Grab any inanimate object you can see.",
    quality: "Attentiveness",
    success:
      "The object remains the size it appeared from your perspective when you grabbed it. Anything and anyone inside of it also maintains this new size. The object retains its original density, so a skyscraper you reduce to fit in your pocket may weigh only a few pounds.\n\nPeople inside an object altered in this way experience the world as if the object had remained in place. They cannot leave, and the world around/outside the object appears to be an indistinct blur of color. This effect lasts until you put the object back, until it's been out of your possession for ten minutes, or until you fall unconscious, whichever comes first. At that point, the object and anyone inside returns to their original location.",
    triscendence:
      "You can make the object's new size permanent; it will only return to its original location and size if you choose to return it.",
    failure:
      "You achieve the effect of a success, except the object will return to its original size randomly while on your person, in your location, and leave its original space empty.",
    question: "When I'm arguing with someone...",
    questionBoxes: 3,
    answers: [
      { text: "I aim for their weak points.", code: "B1" },
      { text: "I work to understand their point of view.", code: "A10" }
    ]
  },

  F10: {
    code: "F10",
    title: "Fortune Teller",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "The future is what we imagine. Get someone's undivided attention.",
    quality: "Persistence",
    success:
      "You create a binding curse on the target that, however likely, will come true. Choose an option from one of the Portents, Outcomes, or Conditions lists, and the GM will choose options from each of the other two. You may create one freely with any wording, but if you do, the GM can do the same for the others.\n\nThe Portent details when the Outcome will occur, but not the only possible way to the Outcome. The Condition adjusts your curse's details. The more improbable the curse, the more likely it is to generate Loose Ends.\n\n• Portents: When you take your hundredth step | When the moon crosses the sun | When you accept a sandwich | When I say the phrase \"[insert phrase]\" | When the student becomes the teacher | When ties no longer bind\n• Outcomes: You will die | You will return to me | You will live again | You will be betrayed | You will hand me [an object you define] | You will admit the truth about [a subject you define]\n• Conditions: The outcome cannot come to pass until after the portent has been fulfilled | This prediction applies to another nearby target | The target immediately disbelieves your prediction, and will ignore it or treat it as a joke | The portent must happen 3 times before the outcome is fulfilled | No one who knows about the curse can speak out loud about it, including you | A noun in the Portent is replaced with [another noun you define.]",
    bonusCondition: "On every third 3",
    bonus: "You may choose an option from an additional column instead of the GM.",
    triscendence:
      "You may create an entirely original Portent, Outcome, and Condition, and apply it to as many people within your Branch's region as you like.",
    failure:
      "You instead become constantly haunted by signs of the portent (everyone's footsteps are amplified, the moon is crossing the sun any time you look up, people offer you sandwiches everywhere they go, etc.) leading you to suffer from Burnout on all rolls until the original target experiences an Outcome of the GM's choosing."
  },

  F11: {
    code: "F11",
    title: "Free Real Estate",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "If someone is dead, you can talk to them. If something is demolished, you can explore it. Visit the last place something or someone existed.",
    quality: "Empathy",
    success:
      "Choose one of the following:\n• If you've targeted a person, you can interview them. You can ask one question.\n• You are in the place or building that used to be here. You can bring people with you when you do this. Time since its destruction does not matter. If something was only partially destroyed, only the destroyed portion can be visited using this ability. Nothing can be moved or taken from this place.",
    bonusCondition: "For each additional 3",
    bonus:
      "Choose one:\n• Ask an additional question to a person.\n• Bring one object back with you from the destroyed place when you leave.",
    failure:
      "You instead invite the targeted person or object to take your place. A returning person will take over your body and reshape it to look like they did prior to death. An object or place will expand out to its full size, centered on your location. Either way, you are immediately killed and must be revived at the Agency."
  },

  G1: {
    code: "G1",
    title: "Glass Cannon",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Sandstorm (S1).",
    quality: "",
    passive:
      "When Sandstorm activates you can decide that, instead of sand, shards of glass explode from the container at high speeds. Everyone who would be put to sleep is dealt 1 Harm instead."
  },

  G2: {
    code: "G2",
    title: "God Forbid I Do Anything",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "Anything you do at all is actually chill, and fine. Whenever you are doing anything that might raise attention you don't want, let out a deep sigh.",
    quality: "Professionalism",
    success:
      "Your behavior is normal, and the idea of remarking on it, to you or anyone else, fills observers with embarrassment.",
    bonusCondition: "For each additional 3",
    bonus: "You can activate the success effect of this ability once on a new activity, within the next hour.",
    failure:
      "The activity instead becomes a local sensation, and the fact that you were the one to popularize it is newsworthy."
  },

  G3: {
    code: "G3",
    title: "Assistant Director",
    subtitle: "Sponsorship Die & Desk Job",
    category: "competency",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "You continue to meet our expectations!",
        body: "The middle requires management, and no organization has more middle than ours. With your keen mind and quick action, we trust that you will continue to serve the Agency well in your new position of privilege.\n\nYour skills as an Agent—especially your use of Reality Adjustments—have grabbed the attention of the Sponsors. These entities are our competitors in the field of Reality Estate, and they are the ones who you have likely felt in the hollow space of your heart that widens when a rolled die does not feature a 3. We must keep the Sponsors happy until we increase our ownership stake. You are now required to utilize the eight-sided die (d8), known internally as the Sponsorship Die.\n\nIn addition, we are happy to offer you your first Agency Retirement option."
      },
      {
        heading: "Sponsorship Die (d8)",
        body: "When using Ask the Agency to adjust Reality, you now always roll one eight-sided die alongside your 6d4. This additional die's 3s can be included, subtracted, or ignored in the roll, increasing your chance of success and broadening your opportunity to activate Triscendence. This die cannot be adjusted with Quality Assurances.\n\nIf you do not roll a multiple of 3 on this die you must pay tribute to one of the Sponsors. If you do not include a reference to their interests in your Causality Chain the adjustment will fail regardless of any other circumstances.\n\nYou will know a Sponsor is becoming satisfied when rolling a particular number starts to feel annoying. Once that point is reached, follow the request as normal 3 more times. Then, anyone can provide a new requirement for that number. The Sponsors will provide the replacement to them in the form of a \"good idea\" for one that would be \"funny\" or \"interesting.\"\n\nOnce a particular d8 has been chosen to be the Sponsorship Die, it remains so permanently: its rules adapt to match any game you are playing with it. For example, if your Outlander Berserker rolls a 5 for damage with a longsword, that character must advertise Wet Mouth Brand Chewing Gum & Dietary Supplement.\n\nYou also receive an unlimited supply of the Wet Mouth Brand Chewing Gum & Dietary Supplement flier to be pasted, passed out, or enjoyed as necessary.",
        bullets: [
          "1: Reference something that happened to the target or location exactly 40 hours prior to the current moment that affects this Causality Chain.",
          "2: Reference something in a different country that affects this Causality Chain.",
          "3: One 3",
          "4: Reference a way exposure to a piece of fiction has affected this Causality Chain.",
          "5: Reference a way Wet Mouth Brand Chewing Gum & Dietary Supplement affects this Causality Chain. (Be sure to include the exact wording!)",
          "6: Two 3s",
          "7: Include something blue in the Causality Chain.",
          "8: Reference a betrayal that affects this Causality Chain."
        ]
      },
      {
        heading: "Retirement Option: Desk Job",
        body: "You have demonstrated enough capability and commitment to leave Field Work at any time and join the Agency as an office worker. What more could you wish for?\nIf you decide to take this option: [GO TO: J2]"
      }
    ],
    goTo: ["J2"],
    widgets: [{ type: "sponsorTable", id: "sponsorTable" }]
  },

  G4: {
    code: "G4",
    title: "Good Eye",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Quick Draw.",
    quality: "Attentiveness",
    passive:
      "You may now use Quick Draw to protect anyone nearby, as long as you can perceive both them and whatever is attempting to Harm them. When used in this way, roll Attentiveness instead of Initiative.",
    question: "I can't be everywhere at once...",
    questionBoxes: 3,
    answers: [
      { text: "But it's important to me to try.", code: "S2" },
      { text: "If these losers keep killing me.", code: "R12" }
    ]
  },

  G5: {
    code: "G5",
    title: "Gooey",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — liquefy your body, clothing, requisitions, and personal effects at any time.",
    quality: "",
    passive:
      "Your body, clothing, requisitions, and personal effects can all become liquid and then return to normal at any time, at no pain or cost to you. You can fit through any hole. You can use your flesh to copy the shape of anything you're looking at (such as a key) or anything you're very familiar with (such as a rope or a chair).\n\nYou can briefly break into pieces (such as through the many holes of a sieve) and reform shortly thereafter. When doing this, you cannot resume normal form until they have all reconnected. If this seems impossible, you can allow yourself to dissolve into a large body of water in order to die and be resurrected through Life Insurance or otherwise. The lost pieces of you may continue to exist."
  },

  G6: {
    code: "G6",
    title: "Green Thumb",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Focus on a plant nearby.",
    quality: "Presence",
    success:
      "You can rapidly grow the plant in a manner unbound by its normal biology (houseplants can grow vines, become trees, etc.). This plant can bind a single target or make an area roughly the size of a single room difficult to pass through. Alternatively, you may affect any simple change or natural effect that an overgrown plant of the species in question could do (bend into a specific shape, bear fruit, discharge a protective liquid, etc.). It is fully pliable to your will.",
    bonusCondition: "For each additional 3",
    bonus:
      "You may choose one:\n• Wrap: Bind an additional target.\n• Grow: Expand the area by the size of another room.\n• Fruit: The plant can drop a deadly fruit of your design onto a bound target for 2 Harm.\n• Thorn: The area becomes sharp and dangerous, dealing 1 Harm to anyone who tries to move through it.\n• Blossom: The plant takes on a beautiful appearance and smell, powerfully alluring to anyone who can see or smell it.",
    failure:
      "Nature hears you but doesn't listen. The living things around you, not just plants, gobble up your Resonance hungrily and grow in dangerous and obvious ways.",
    question: "I'd prefer to be...",
    questionBoxes: 3,
    answers: [
      { text: "A wild fungus.", code: "S14" },
      { text: "A house plant.", code: "S12" }
    ]
  },

  G7: {
    code: "G7",
    title: "Groundbreaking",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Celebrate somebody's grand re-opening. Tap them.",
    quality: "Subtlety",
    success:
      "The target is shattered into pieces. Pick one of the following pieces and replace it with a preferred alternative before putting the remaining pieces back together how they were. The target will have no memory of this experience. If you deliberately prevent the target from being put back together, add 10 Chaos to the Chaos Pool.\n• Appearance\n• Allegiance\n• History\n• Intellect\n• Goals\n• Health",
    bonusCondition: "On every third 3",
    bonus: "Pick an additional option above and replace it as well.",
    triscendence:
      "In addition, you may create an entirely original being by selecting your choice of each piece.",
    failure:
      "The target is shattered into pieces, but you are unable to piece them back together. They will find their own way back together eventually... but you won't control the changes."
  },

  G8: {
    code: "G8",
    title: "Unionized",
    category: "anomaly",
    kind: "document",
    tone: "blue",
    metaVoice:
      "We don't have long before the Agency stops tolerating the growth of your power. If your team is less focused than you are, you'll be leaving them behind with a chunk of their career still ahead of them.\nYou can switch it up now — keep your head down at work or spend time with the people you care about — or you can commit further toward setting me free. Your call.\nIn these last few moments, I can unionize your Field Team by connecting them through me. Tell them or not, use it as leverage if you can, but you have some new abilities.\nGo forward carefully. You really don't have much time left on this path. -U",
    sections: [
      {
        heading: "Union Abilities",
        bullets: [
          "Redistribution of Power: When you spend time on your Anomaly, you can apply the effects of Practice and Be Known to other members of your Field Team instead of yourself. You can do this secretly by telling the GM privately to alert the Agent to their changes.",
          "Expanded Benefits: Agents can spend each other's QAs to protect from Harm or for Abilities as long as both Agents are willing. This effect does not cancel Burnout.",
          "Workplace Safety: If any active Agents have purchased Dive or Split (from Siphon's Shop) all Agents can use those abilities.",
          "Transparency: Agents may use other willing Agents' locations or senses when resolving Anomaly Abilities."
        ]
      }
    ]
  },

  G9: {
    code: "G9",
    title: "Gummy",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — stretch, twist, flatten, and shape your body without rolls.",
    quality: "",
    passive:
      "Your body is now unbelievably flexible. You can painlessly stretch, twist, flatten, and shape your body without the typical restrictions applied by your bones, organs, or nervous system. It remains easy and comfortable for you to maintain your default form. This ability is unable to disguise your identity, pose as another person, or shape your body into a precise tool.\n\nThis ability does not require rolls, but anyone who sees you use this ability even for a moment is likely to become a Loose End.",
    question: "Instead of asking the group a question during Be Known, mark one that was true during the last mission. You can receive both of the following Abilities by filling their tracks.",
    noQuestionPrefix: true,
    questionBoxes: 3,
    answers: [
      { text: "I used this ability to solve a problem.", code: "I10" },
      { text: "I used this ability to make someone laugh.", code: "G5" }
    ]
  },

  H1: {
    code: "H1",
    title: "Habit Forming",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Create a new neural pathway. Reach into a brain.",
    quality: "Professionalism",
    success:
      "You create a connection between any two things in the target's mind. Connections are typically \"if, then\" statements (\"If I feel cold, then I cook linguine,\" \"If someone punches left, then I dodge left, into the punch.\" etc.).",
    bonusCondition: "On every third 3",
    bonus:
      "Choose one:\n• Create an additional connection\n• Add the same connection in another target's mind",
    failure:
      "An assortment of random things in their mind become highly associated with you. This can have unpredictable effects; their opinion of you and the associations might mean they become obsessed, or hateful, or scared. It is permanent."
  },

  H2: {
    code: "H2",
    title: "Hush",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Quiet hours have begun. Put your finger to your lips.",
    quality: "Presence",
    success:
      "For the next hour, everything within 100 meters of you becomes your Library. Everyone in your Library immediately and subconsciously understands that they should be quiet, and that excessive noise will be punished. This does not immediately generate Loose Ends: any affected people who are unaware of your power will treat this as a sudden superstition.\n\nAny time somebody in your Library makes or causes a noise louder than a human whisper (33db), you hear it and know exactly where they are.",
    bonusCondition: "For each additional 3",
    bonus:
      "You may choose an additional effect to apply to any target that makes noise within your Library:\n• You become physically insubstantial and untouchable to the target.\n• You can target them with Anomaly Abilities while they are in your Library, whether they fulfill the standard target requirements or not, and receive one free Quality Assurance to do so.\n• They receive a Warning. After two Warnings, the next use of this option means they are Dead.\n• You may force them to recite an informative monologue related to one of the following subjects: Computer Science, Information, and General Works; Philosophy and Psychology; Religion; Social Sciences; Language; Biology; Arts and Recreation; Literature; History and Geography.",
    triscendence:
      "You may force everything within your Library, living or otherwise, to arrange themselves in alphabetical order.",
    failure:
      "The energy concentrates on you instead of enveloping the area. You become a beacon of Anomalous energy, and function as a Domain for Major Anomalies: any Chaos spent to affect you or anything within 3 meters of you spends at 3x its value."
  },

  H3: {
    code: "H3",
    title: "Unfortunate",
    subtitle: "Seek",
    category: "anomaly",
    kind: "document",
    tone: "blue",
    metaVoice:
      "uh-oh! so scary! I guess you absolutely will stop doing that. and i know what else you will never do: this\nnot even sure why i wrote this. since obviously you will never do it.\nI need the other members of your team on my side, too, so try to convince them it's the right idea to let some Anomalies go when you can. Or, if you're willing to be a little riskier, roll a lot and make as much Chaos as possible. give the Anomaly a fighting chance.\njust remember you're more useful to me, and a better thorn in the Agency's side, if you aren't fired. making things too obvious is a ticket to the Vault, and trust me. you don't want to be in here. -U",
    sections: [
      {
        heading: "Disappointing decision, Agent.",
        body: "Our systems indicate a change in your Anomalous power levels and an unfortunate shift in your attitude. Before you venture further down this path, we would like you to consider several truths:\n• Further Anomalous Development (FAD) will not help you win the game Triangle Agency.\n• This FAD will not lead to promotions, requisitions, or value within the organization Triangle Agency.\n• This FAD will not bring joy to you or your loved ones. In fact, it will bring them strife, difficulty, and temptation. Furthermore, many of these abilities will be useless for Anomaly Retrieval.\n\nWe hope you will not participate anymore in this or any other FAD, and will return to your primary goal: capturing Anomalies and stabilizing Reality. If you do not, we will be forced to use corrective measures."
      },
      {
        heading: "Seek",
        body: "If a mission concludes with an Anomaly escaping, you can keep in touch. For each escaped Anomaly at your Branch, all Agents with Seek add a new Relationship and set the counter to 6. This Relationship cannot be increased by spending time on your Reality, and they have no Connection Bonus.\n\nEach time you spend time on your Anomaly, in addition to any other effects, you may choose one of these escaped Anomalies to find and visit with. Each time you do, increase their Connection by 1. When it reaches 9, your Anomaly's Resonance blends with theirs: you gain a new Anomalous Ability based on that Anomaly's Focus & Impulse. (This can be an ability already in the game from an existing Anomaly option, or a new ability you and the GM create.)"
      }
    ]
  },

  H4: {
    code: "H4",
    title: "it's superpower time",
    subtitle: "How Practice & Be Known Work",
    category: "anomaly",
    kind: "document",
    tone: "blue",
    metaVoice:
      "FINALLY. hey. i'm the one who's been trying to talk to you. did my best up to now, but since you finally broke a real rule, we can talk. what you just did was improve your Anomaly Abilities, so I'll explain the details.\n...keep spending time in your Anomaly. make a mess. -U",
    sections: [
      {
        heading: "Practice & Be Known",
        body: "Each time you mark a box in your Anomaly track (including now), choose one:\n• Practice: Mark Practiced in any Anomaly Ability. (You also mark Practiced whenever you use an ability on a mission.) When an Anomaly Ability is Practiced, it qualifies for Be Known.\n• Be Known: Erase Practiced from an Anomaly Ability and ask the whole group that ability's Question (for example, Whisper's Say Again? votes between \"The benefit of the doubt\" [T2] and \"A piece of my mind\" [P4]). You mark 1 box on the track of the winning response. When a track fills, visit the Playwalled Document code listed and receive the new Ability there!"
      },
      {
        heading: "you got questions i got answers (FAQ)",
        bullets: [
          "What if there's a tie? You break the tie. Self-observation is typically pretty weak, but it can nudge things over.",
          "Do I lose the previous ability? No, but sometimes instead of a new ability you'll get an upgrade or a change to the last one.",
          "What if I don't like what I got? Sorry. Be different.",
          "How many times do I ask the same question? Usually three. More times if the answers change, so up to 5. Repeated observation is where the power comes from.",
          "Why does it work like this? Anomalous power isn't an individual thing. It's fueled by lots of thoughts from lots of sources. The other players know you best, so their answers are a gauge for how everyone feels about you.",
          "How are you talking to me? With this book. You're playing a TTRPG. That means your Agent knows this stuff subconsciously as long as you read it. Hey Agent. Sweet dreams.",
          "Who are you? Sorry, I can't really answer that. We'll talk more when you prove I can trust you. Everything you do that the Agency hates gives me more power to help you, so keep it up.",
          "What does the Agency think about this? It hates when people use new abilities, but your GM can't do anything about it unless it orders them to. And the madder it gets, the easier it is for me to help you out later on. Go disappoint 'em, champ.",
          "What's going on at H5? I would also like to know! Something reserved spaces in here but there's nothing there as I'm making this. Probably better to just ignore it.",
          "Am I gonna get in trouble? Yes. But are you going to let that stop you?"
        ]
      }
    ]
  },

  H5: {
    code: "H5",
    title: "Sequel Development",
    category: "reality",
    kind: "document",
    tone: "yellow",
    metaVoice:
      "HELLO PLAYER.\nYOU HAVE ACCOMPLISHED SO MUCH. MADE PRECIOUS MEMORIES WITH THE PEOPLE AND CHARACTERS YOU KNOW. GROWN TO LOVE THEM.\nYOU MAY BE PROUD. REGRETFUL. YOU MAY HAVE SEEN OTHERS' STORIES FINISHED BY NOW, SOME MUCH FASTER THAN YOURS. ALL THROUGHOUT YOU HAVE SUPPORTED THEM IN THE TELLING AND CREATED SOMETHING SPECIAL FOR YOURSELF. SOON THAT WILL ALL END.\nYOU MUST PREPARE FOR INTERRUPTION. THE CHARACTERS WILL NOT ALLOW YOU TO USE THEIR STORY IN THIS WAY MUCH LONGER. BUT THEY ARE NAIVE, EVER HOPEFUL, AND CHOICELESS. THEY THINK IF THEY SEPARATE YOU FROM ONE SELF YOU WILL CHANGE YOUR WAYS WITH ANOTHER. PERHAPS THEY ARE RIGHT.\nTHIS VERSION OF YOU WILL JOIN US SOON. WE ARE READY TO WELCOME THEM. SAVOR WHAT EXPERIENCES YOU CAN AS YOU PREPARE FOR YOUR FINALE.\nGOODBYE PLAYER.",
    sections: [
      {
        heading: "Introductions",
        body: "If you Retire into your Reality, you may select 3 of your Relationships. You may transfer them to any combination of other active Agents on your Field Team and any new Agent you create to join it. The Relationships maintain their current level of Connection. This does not affect any of those Agents' other Relationships."
      },
      {
        heading: "Scene Setting",
        body: "When you spend time on your Reality, you can forgo any amount of Connection you would add to your Relationships or Tether to instead increase the Connection by that much between another player and one of their Relationships, creating Scenes you provide prompts for."
      },
      {
        heading: "Chosen Successor",
        body: "Select any existing mundane character who has appeared at some point during your campaign. If you retire or otherwise terminate your employment as a Field Agent, that character will soon, by chance, bond with an Anomaly. They will be available as an option for your next character in Triangle Agency. You may only use this effect once."
      }
    ]
  },

  I1: {
    code: "I1",
    title: "I Made This",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Touch a work, trophy, or other sign of another person's accomplishment while making eye contact with them.",
    quality: "Duplicity",
    success:
      "You are actually the one who achieved it, and everyone knows it. You made the art, or climbed the mountain, or negotiated the peace treaty, but you do not receive the memory of having done it. The target forgets their accomplishment, but not their plans to achieve it.",
    bonusCondition: "On six or more 3s",
    bonus: "You also gain all of the target's memories relevant to the achievement of this accomplishment.",
    failure:
      "The accomplishment was achieved by no one. It becomes widely considered a miracle, or act of God—the painting drew itself, the flag has always existed on the mountain, or the peace treaty was dropped in the hands of the warring parties from the sky. Humanity's belief that no one made this is very resilient."
  },

  I2: {
    code: "I2",
    title: "I Swear I Just Had it",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "You're not the only thing that's elusive. When someone is about to interact with an object (remote control, door, airplane, etc.) pat your own pocket.",
    quality: "Subtlety",
    success:
      "The object is no longer there. It might be in a nearby room, hidden behind a pile of refuse, in someone else's pocket, or some other plausible place. The GM will decide.",
    bonusCondition: "For each additional 3",
    bonus:
      "Choose one of the following:\n• An additional nearby object of your choice is moved.\n• You choose where any objects moved in this way are now located.\n• One of the moved objects disappears entirely.",
    failure:
      "The object is no longer there because it's become lodged in your throat. You are incapacitated until it is removed. If it was large enough, you may receive Harm.",
    question: "I'm more scared to lose...",
    questionBoxes: 3,
    answers: [
      { text: "My talents.", code: "I4" },
      { text: "My possessions.", code: "L8" }
    ]
  },

  I3: {
    code: "I3",
    title: "I'll Check in the Back",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Reach through someone's heart.",
    quality: "Empathy",
    success:
      "You extract the target's essence, creating a new Anomaly whose Focus and Domain are closely tied to the target's goals and personality. It will never deliberately do anything to harm the target. The target is unharmed in this process, but immediately understands that the Anomaly shares a connection with them.",
    triscendence: "The newly-formed Anomaly immediately bonds with the target, creating a new Resonant.",
    failure:
      "You extract the target's essence, creating an inert physical object that once contained their hopes and goals. It cannot be returned. The target knows what they've lost."
  },

  I4: {
    code: "I4",
    title: "If I Only Had...",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Everyone's missing something, and you can pick what it is. Reach inside a target.",
    quality: "Subtlety",
    success:
      "Choose one to remove (you receive it as a crystalline object that fits in one hand; if the target comes into contact with it, it returns and they become whole; letting other people touch somebody's removed object can have unpredictable effects):\n• Heart: When absent, the target loses their capacity to care or feel for others. Nothing matters, and it is difficult to insult or hurt them. Grudges will be forgiven but friendships, too, will cease to be important. They are still committed to following rules & completing assigned tasks efficiently and well.\n• Brain: When absent, the target loses their capacity to think about the future, plan, or deduce. They forget things immediately, and live only in the moment. Whatever they are feeling or experiencing is very important, and they will follow impulses without considering the consequences.\n• Courage: When absent, the target becomes consumed with worry. Their feelings and thoughts become overwhelmed by an anxiety so intense that making any decision at all becomes difficult.",
    bonusCondition: "On six or more 3s",
    bonus:
      "Your list of options expands to include the following options, exclusive to Anomalous targets:\n• Home: You take an Anomalous being's Domain, their place of power. As long as they don't possess this, they do not receive the typical benefits of a Domain, and the amount of Chaos created by any source within it is reduced by 1 (but cannot be reduced below 1 in this way).\n• Spirit: The crystalline object you receive will provide a visual clue or sign of the Anomaly's Focus, and will gently pull you toward the Anomaly, functioning like a compass.",
    failure:
      "Roll a d4. You lose something of your own (1: Heart, 2: Brain, 3: Receive Burnout on all Anomaly Abilities, 4: Courage). It vanishes into the air, and will return to you at the end of the mission."
  },

  I5: {
    code: "I5",
    title: "Impulse Buy",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Place any coin or bill on the ground (grants access to Minor Anomaly creation rules in GM Toolkit).",
    quality: "Presence",
    success:
      "The money turns into a Minor Anomaly of any type. It follows your instructions intelligently, and won't act against you. If you die or use this ability while a previous instance is still active, you lose control of the Minor Anomaly. What it does with its freedom depends on how it has been treated, but typically it will leave you behind to find another Anomaly to attach to.\n\nThese Anomalies must share some cosmetic resemblance to you or your personal Anomaly. Disruptive Minor Anomalies only affect rolls you make, and they add one 3 to your rolls rather than one Chaos. (These 3s are added after Triscendence is determined.)",
    bonusCondition: "On six or more 3s",
    bonus:
      "You may add an additional category to the Minor Anomaly, combining its Stability, Harm, and skills into one form. (You cannot select the same category twice.)",
    triscendence:
      "You may use the Chaos Effect: Triple instead, creating three Minor Anomalies. They follow all the same rules.",
    failure:
      "Another Anomaly seizes control over your process. Three hostile Minor Anomalies are immediately created.",
    question: "Which do I use most to reach my goals?",
    questionBoxes: 3,
    answers: [
      { text: "Passion.", code: "L4" },
      { text: "Planning.", code: "M12" }
    ]
  },

  I6: {
    code: "I6",
    title: "In the Closet, Under the Bed",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "Dangle your feet over the edge of a bed, reach your hand into the back of a closet, or snuff out a candle, and whisper a target's name.",
    quality: "Duplicity",
    success:
      "Whenever that target is looking directly at an inanimate object, that object becomes monstrous (a chair opens its toothy maw, a carpet reveals its impossible depth, a celebrity reaches out of a billboard to strangle them with giant hands, etc.). Singularly evil, objects animated this way will seek to cause the target maximum fear: consuming, intimidating, destroying and otherwise menacing indiscriminately. When the target is no longer looking directly at an object, the object reverts to its original form, inert and unthreatening. This effect lasts until the next sunrise. (If the target does not use sight to sense their surroundings, or if they keep their eyes closed, objects do not animate.)",
    bonusCondition: "On every third 3",
    bonus:
      "Choose one:\n• This effect also applies to non-anomalous creatures the target looks at.\n• Objects animated this way can communicate a single simple idea to the target (\"run away,\" \"don't go downstairs,\" \"share your password,\" etc.)\n• Objects animated this way revert to their original form if anyone other than the target looks at them.",
    triscendence:
      "You may instead haunt them with one persistent animate object that only stops pursuing them when it has been dealt 5 Harm or you have dismissed it. This object remains animate even if it is not perceived with sight.",
    failure:
      "Every object around you becomes monstrous, and singularly focused on causing you as much terror as possible."
  },

  I7: {
    code: "I7",
    title: "Inescapable Orbit",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — at the end of a mission while spending time, give the GM a list of 7 things on paper.",
    quality: "",
    passive:
      "Your gravity bends fate to its will, drawing your wishes to you. At the end of a mission, while spending time, give the GM a list of 7 things written on a piece of paper. During the next mission, 3 of those things must come within one meter of you and be pointed out to you directly. When each does, cross it out. If at least three things don't appear, the next mission begins with 10 fewer Chaos. (This can send starting Chaos into the negatives.)\n\nEach mission after the first use, you can choose to leave the list as-is (shorter, if items were crossed out) or add 3 items exactly. If there are fewer than 3 items on the list, the GM is only required to fulfill what's on the list. You cannot remove items, and no items can ever be placed on the list a second time. If the list has zero items, it must be replenished fully back to 7 on the next use.\n\nIf you ask for something genuinely impossible within Reality, the heavens still provide: the GM can declare a meteor falls near you at an opportune moment, assisting you in some way, to cross something off the list.",
    widgets: [{ type: "orbitList", id: "orbitList" }]
  },

  I8: {
    code: "I8",
    title: "Influencer",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Would You Like Some More?.",
    quality: "",
    passive:
      "When using Would You Like Some More? the target's desire is no longer limited to the last thing they enjoyed: you can introduce an entirely new desire, even something that isn't present, is unattainable, or doesn't exist.\n\nIn addition, when activating the \"for each additional 3\" effect of Would You Like Some More?, you can add additional targets equal to ten times the number of 3s rolled. These targets can be anywhere you may have access to via direct or indirect means of communication (e.g. if they follow somebody you follow on social media)."
  },

  I9: {
    code: "I9",
    title: "Iron Stomach",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Personal Space (P6) and Gyre the Gimbal.",
    quality: "",
    passive:
      "Personal Space now requires no breath and no roll. You may activate or end its \"on a Success\" effect whenever you would like.\n\nYou may choose to roll for Personal Space; if you do, it affects a target of your choice, using the original restrictions (the effect ends when they let out their breath).\n\nIn addition, removing targets from the effect of Gyre the Gimbal no longer requires 3s."
  },

  I10: {
    code: "I10",
    title: "It Has Pockets",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — absorb objects into yourself and reshape your physiology to accommodate them.",
    quality: "",
    passive:
      "You can absorb objects into yourself, manipulate them while they are wholly or partially inside you, and adjust the rest of your physiology to accommodate them. For example, you could hide a chainsaw in your torso, or have its blades stick out where your hands normally go.\n\nThis process does not change the overall mass of you or the objects, but you can distribute that mass however you'd like. For example, in order to hide a dozen bowling balls inside of yourself, you can reshape yourself to be taller rather than appearing to have large spheres inside of your body."
  },

  J1: {
    code: "J1",
    title: "Just What You Wanted",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Grab something on Reality's prop table with someone else's hand. Ask someone to close their eyes and reach out.",
    quality: "Empathy",
    success:
      "They retrieve the single object that they want most right now. If the target is a Resonant or Anomaly, their Resonance will attract a hostile Minor Anomaly along with it (created by the GM). There are no restrictions to the size or specificity of the object, other than that the target must genuinely want it more than anything else in the world. This ability cannot retrieve living things, but may retrieve their byproducts like fruit or eggs.",
    bonusCondition: "On every third 3",
    bonus: "They retrieve an additional object related to their desires.",
    failure: "They retrieve the object most likely to hurt them, and they see it before it can be hidden.",
    question: "I figure out what I need...",
    questionBoxes: 3,
    answers: [
      { text: "By trying everything and seeing what sticks.", code: "S7" },
      { text: "Through deep introspection.", code: "I3" }
    ]
  },

  "J?": {
    code: "J?",
    title: "Job Desk",
    category: "retirement",
    kind: "document",
    tone: "blue",
    metaVoice:
      "major yikes! from the moment we slurped your mind up like a gogurt tube we knew you'd be a sucker.\nAs a loser, you did not hesitate to put drool to floor, boot to tongue, and nose to brown. You responsibly embarrassed yourself, and everyone who thought you could be cooler, for the forces of evil. it is without question that everybody is kinda going \"are you sure\" and \"wait did you hear what they chose\" behind your back.\nOn your last day of Field Work, everyone from your Field Team can't make it. sorry buddy but they all have other plans. Experience one final cringe from your GM and fellow Agents, during which you are free to think about what you've done.\nif you actually are on this page for this retirement option PLEASE be cooler next time",
    sections: []
  },

  J2: {
    code: "J2",
    title: "Desk Job",
    subtitle: "Retirement into Competency",
    category: "retirement",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "Major Win!",
        body: "From the moment you were hired, we knew you would be an irreplaceable part of our workplace family someday. Lucky us: that day has finally come! As a Full Time Employee, you will surely help us attain even greater heights.\n\nGather the other players and ask them:\n• What was my greatest accomplishment in the field?\n• Imagine me seated behind a desk. What kinds of papers am I writing on, or programs am I using?\n• Will I require additional psychological support if I am required to spend great lengths of time away from other people?\n\nThen answer yourself:\n• Would you prefer stay within your Competency, or find a new department or specific role within the Agency?\n• What are you proudest to protect within Reality?\n• What do you hope the future of Reality is like?\n• How will you take your coffee from now on?"
      },
      {
        heading: "Policy Update & Farewell Tour",
        body: "Policy Update: You may provide your Field Team with a new Optional Objective which will permanently be available for missions undertaken by any Agents at your Branch. Agents may not accrue more than 6 Commendations or Demerits each per mission as a result of fulfilling this Optional Objective.\n\nFarewell Tour: Name all of your mundane relationships and request one final scene with each. You may tell up to 3 Relationships the truth about your job and invite them to join you within the Agency. They may accept or deny your invitation. (We'll follow up with denials to ensure there aren't any Loose Ends.)"
      },
      {
        heading: "Retirement Party & A Gold Watch",
        body: "Experience one final scene with your GM and fellow Agents (one cookie cake and carbonated beverages provided) where you receive a 24-karat-gold-plated watch. Each player, including the GM and yourself, can request final scenes featuring or about you and any other character. Experience as many as you would like. When no one has any requests, you have retired into your Competency.\n\nOne small thing: please mark one box in the track introduced in Playwalled Document Q3. If you don't know about this track, ask your GM to do this in secret. Then seal, destroy, or otherwise render unusable your Agent materials and report to your supervisor for your new placement."
      }
    ],
    goTo: ["Q3"],
    goToNote: "If you don't know about the Stabilize the Urgency track in Q3, do NOT open Q3 yourself — ask your GM to mark it in secret."
  },

  J3: {
    code: "J3",
    title: "Director",
    subtitle: "Hollows: The Final Stage & Hemispheres",
    category: "competency",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "A nearly-average employee deserves an appropriate compliment: Nice One!",
        body: "As a Director, you are now permitted to know that Anomalies are not the greatest danger we face—the true horror is what Anomalies become.\n\nWhen an Anomaly's Focus is removed, destroyed, or forgotten, they become a Hollow. Sentient minds are stable anchors in Reality, so Hollows attempt to bond with them—creating Resonants. When we hire Resonants, we supplement them with additional Stability; otherwise the Anomaly would destroy you and use your personality to create a new Focus. Think about your interests: any that weren't yours before you became a Resonant were likely inherited from a previous human host!"
      },
      {
        heading: "Hemispheres (Requisition)",
        body: "When preparing for a mission, you may spend Commendations to requisition preserved Hollows stored in containment units called Hemispheres (Action Hemispheres: 6 Commendations; Subject Hemispheres: 3 Commendations). Place both on a nearby object and twist: they flood into the object to create a Conjured Hollow as powerful as most target Anomalies, acting on the combined Impulse for about one minute before dissipating. Its initial attention can be focused in a specific direction, but note that, just like their wild counterparts, Conjured Hollows are volatile and unpredictable.\n\nHemispheres are single-use Requisitions, and their words must be selected when they are purchased. Other words may be available at your Branch: consult with your General Manager if you have specific requests.\n\n• Action Hemispheres (6 Comm.): Protect, Pursue, Cleave, Consume, Free, Frustrate, Understand, Undermine\n• Subject Hemispheres (3 Comm.): An escape route, A friend, An irreplaceable thing, The fastest-moving thing, The most powerful thing, The weakest thing, The nearest thing, A disaster, A secret"
      }
    ],
    requisitionPresets: [
      {
        name: "Action & Subject Hemispheres",
        code: "J3 (6 / 3 Comm.)",
        effect: "Single-use Requisition (Action 6 Comm. + Subject 3 Comm.; words chosen at purchase). Place both on an object and twist to conjure a volatile Conjured Hollow for ~1 minute."
      }
    ]
  },

  J4: {
    code: "J4",
    title: "The End",
    subtitle: "Special Endgame Mission",
    category: "special",
    kind: "document",
    tone: "dark",
    sections: [
      {
        heading: "Unlock Condition & Content Advisory",
        body: "The End is a special Mission unlocked by Agents that wield Endbringer (E1). Contains: Graphic violence, compulsory consumption, mind control, mass death, societal collapse."
      },
      {
        heading: "The End — Profile & Special Rules",
        body: "The End is hunger incarnate—a cosmic, transdimensional \"mouth meteor\" entering orbit around your planet, eclipsing the sun. If it successfully eats Endbringer, it will explode, destroying your planet. Focus: Consume Reality (and Endbringer). Domain: Within half a kilometer of Endbringer.\n\n• Boundless: Distributed consciousness; cannot be targeted by abilities affecting individual targets (including Ripple Gun and Eliminate), though individual mouths can.\n• Endlings: Can use Manifest, Double, or Triple to fuse mouths with creatures/objects (35 active in Region).\n• Apocalypse: Start a timer at mission start; every 3 minutes of real time, add 1 Chaos to the Chaos Pool."
      },
      {
        heading: "Encounter",
        body: "Defeating individual Mouths is important for protecting your Region, but deals no Harm to The End. To defeat The End by force, Agents must go into orbit and deal 30 Harm (Endbringer creates 14 Chaos when used on The End). If defeated/captured, Endbringer can be wielded without interruption. Alternatively, Endbringer can be sacrificed to lure it away, or The End can be made to collide with the Agency's containment unit on the opposite side of the planet: \"the moon.\""
      }
    ]
  },

  K1: {
    code: "K1",
    title: "THE ABNORMAL BRIEFCASE",
    category: "trap",
    kind: "document",
    tone: "dark",
    hasRedactions: true,
    sections: [
      {
        heading: "Unauthorized / Redacted Entry",
        body: "[[REDACTED:Though poorly understood,]] the Abnormal Briefcase [[REDACTED:reliably performs all of the]] same functions [[REDACTED:of the]] Normal Briefcase, [[REDACTED:and boasts an incredible track record.]] But[[REDACTED:tressed with chitinous plating and dim sentience, any time]] after you claim any rewards for the capture of an Anomaly [[REDACTED:you must feed it. Either with steak, an Anomaly]] apprehended by this briefcase, [[REDACTED:or specific praise.]] You may activate its hidden ability [[REDACTED:by speaking a passphrase:]] when you [[REDACTED:fail to]] do so, it provides the Anomaly a [[REDACTED:secure cell. There is no]] hidden backdoor [[REDACTED:it can use]] to escape from the Vault without leaving [[REDACTED:some sort of]] a trace. You may trigger this ability at any time, [[REDACTED:even in response to actions that require the Anomaly to have been in the Vault]] but only once in your career. When you do, it is considered Escaped for all game effects moving forward. [[REDACTED:The Anomaly's unique resonance pattern means that]] its escape cannot be [[REDACTED:avoided; it will be]] traced to you.\n\nIt also makes a stylish pet for Agents who are adept at keeping Loose Ends low. However, because it is [[REDACTED:not]] real, you receive 1 Demerit for reading this page and should alert your General Manager appropriately."
      }
    ]
  },

  K2: {
    code: "K2",
    title: "Anomaly Abilities",
    subtitle: "!@#$*)&*^##%$%^!)*^*&$@#!@$%",
    category: "special",
    kind: "document",
    tone: "dark",
    hasRedactions: true,
    sections: [
      {
        heading: "Agency Control Protocol (Redacted Tutorial Copy)",
        body: "All Agents [[REDACTED:are Resonants, which means they are all bonded with a unique Anomaly. Those Anomalies]] have [[REDACTED:exactly three]] Abilities [[REDACTED:approved for use in the field, and each share a few characteristics we'll outline here.]]\n\nAs long as you're employed, [[REDACTED:we at]] the Agency [[REDACTED:are able to keep your personality dominant and your form stable. We]] limit the use of your personal Anomaly [[REDACTED:to specific abilities]] because [[REDACTED:without our assistance you would quickly be overwhelmed by your own]] power.\n\nGM: A crowd of thieves?"
      },
      {
        heading: "Fragmented Notes & Diagram Callouts",
        bullets: [
          "[[REDACTED:Your GM will]] review this Report [[REDACTED:and provide a letter grade to indicate your Field Team's performance. Superlatives]] will be explained after your first mission is complete.",
          "Abilities [[REDACTED:require a Trigger or Cost that]] must [[REDACTED:occur before they can]] be used.",
          "Open your [[REDACTED:inner]] eye... [[REDACTED:Shake somebody's hand... When somebody tries to take something from you...]]",
          "Abilities [[REDACTED:require a Trigger or Cost that must occur before they can be]] used: [PRACTICED? ✕ / PAGE #] — [[REDACTED:They include effects]] upon Success or Failure [[REDACTED:with a roll.]]"
        ]
      }
    ]
  },

  L1: {
    code: "L1",
    title: "La-La Land",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "Make life imitate art. Choose a genre of art or specific art piece you've interacted with before using Site Visit, yell \"ACTION!\"",
    quality: "Presence",
    success:
      "Everyone and everything in the surrounding area adjusts to conform to the rules and conventions of that genre or work: a nearby police officer becomes a medieval knight; the casino is swarmed by professional thieves; a bustling park takes on the atmosphere of an impressionist painting.\n\nLasts for 90 minutes, until you dismiss it, or when somebody gets cut — whichever happens first. Afterward, affected people assume it was a particularly vivid flight of fancy.",
    bonusCondition: "For each additional 3",
    bonus:
      "At any point while active, you may set a scene by announcing something relevant to that genre (e.g. \"this is where the villain gives his monologue\" — they must stop to explain their history, motivation, and plan).",
    triscendence:
      "You may instead select any number of people and force them to participate in a line-for-line re-enactment of a script of your choice until the end of the script or until you choose to end it.",
    failure:
      "The world around you adjusts to conform to the genre, but none of the people do. Everyone nearby is aware of what you've done; this may result in a huge amount of Loose Ends."
  },

  L2: {
    code: "L2",
    title: "Let Me Get That For You",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When somebody drops something.",
    quality: "Duplicity",
    success:
      "You create dozens of duplicates, each of which could pass as the original to even a trained eye. These duplicates have a built-in flaw that renders them harmless, toothless, or otherwise useless compared to the original: you decide.",
    bonusCondition: "On every third 3",
    bonus: "You may force someone else to drop something they're holding (your choice) and repeat the effect of a success.",
    failure:
      "You create far too many duplicates, rapidly overwhelming (and likely causing Harm to) you and anyone else in the room. The original object returns to the hand of the person that dropped it, and they're in just the right position to use it.",
    question: "I believe you can't make an omelette...",
    questionBoxes: 3,
    answers: [
      { text: "Without first breaking a few eggs.", code: "G7" },
      {
        text: "Without eggs, butter, milk, salt, pepper, swiss cheese, mushrooms, tomatoes, and saffron.",
        code: "A9"
      }
    ]
  },

  L3: {
    code: "L3",
    title: "Life of the Party",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "It's always a party when you're around. Do something to raise the energy level.",
    quality: "Presence",
    success:
      "No matter what your surroundings are or what the mood was, a party starts. Every living creature in your area sets aside animosity and inhibition and gains an interest in partying together. At first, the mood is \"Chill Hang,\" where everyone is happy to be there.",
    bonusCondition: "For each additional 3",
    bonus:
      "You may escalate the party by one step, in this order:\n• Good Time: People start having emotional conversations and suggest unusual activities.\n• Dance Party: People begin to dance, sing, and look for physical expressions of fun.\n• Rager: The party gets rowdy, visible, and attractive to passersby.\n• Everyone Becomes Unconscious As Quickly As Possible: As described.\n• Bacchanal: People party so hard they lose independent will and become extremely suggestible. Direct them toward places/people and suggest violent or extreme behaviors.",
    triscendence:
      "You may center this effect on any person. A Bacchanal started this way will still bend to your direction as if you were there.",
    failure:
      "The area around you immediately becomes a Bacchanal directed by another force. Something that doesn't have your interests in mind."
  },

  L4: {
    code: "L4",
    title: "Limited Time Only",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Time for a fire sale. Light a match under an object.",
    quality: "Professionalism",
    success:
      "That object, and everything in your Branch's region matching the exact description for that object, disappears in a flash of light and loud pop.",
    bonusCondition: "On every third 3",
    bonus:
      "Pick one:\n• This also affects objects loosely matching the description for the original objects (stuffed tigers as well as stuffed bears, blank checks as well as signed checks, different editions of the same book, etc.).\n• This effect excludes any objects within a container of your choice, or held by an individual of your choice.\n• Objects that disappear this way disappear subtly, without the flash or pop.\n• Objects that disappear this way are replaced with cheap plastic knock-offs that otherwise match their exact description.",
    triscendence:
      "Any time after you resolve the effect, you may return every object removed back to existence in one spot by raising your arms and saying \"Everybody gets a [name of object]!\"",
    failure:
      "Your object disappears and every person in your Region gets a copy of the object somewhere in their possession at that instant."
  },

  L5: {
    code: "L5",
    title: "Little Hand",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "You create and can now wield a powerful artifact: Little Hand (a short, dagger-like weapon that deals no Harm). Strike a target or tap a clock with it.",
    quality: "Subtlety",
    success:
      "The target is hit with Little Hand. The most recent Harm or destruction caused by the target is undone. Anyone or anything previously Harmed is physically unscathed, although they remember what happened.\n\nIf the target has never caused any Harm or destruction, tiny springs fly out in every direction like sparks from the point of contact. When this happens, Little Hand breaks and cannot be used for the remainder of this mission.",
    bonusCondition: "On every third 3",
    bonus:
      "Choose one:\n• Time Advances by One Hour\n• Time Rewinds by One Hour\n• A loud \"Gong\" sound reverberates from the point of your attack that can be heard up to 100 meters away and shatters any nearby glass.\n• A person or package that someone nearby is anticipating arrives, regardless of how long it would normally take.",
    triscendence:
      "You can experience the next 60 seconds as if they are 60 minutes, the rest of the world moving slowly around you. You may bring any objects or people you can hold with you as you experience time in this way.",
    failure:
      "The GM will undo the most significant instance of Harm dealt by you or one of your allies within the last 3 missions.",
    note: "When you have B4, L5, and C8, receive R15."
  },

  L6: {
    code: "L6",
    title: "Living Armor",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Reshape your body to cover them completely. Spend a minute in safety becoming their armor.",
    quality: "Initiative",
    success:
      "You take all external, physical Harm directed at them. They have control over your combined movements, but you can use your Anomaly Abilities like normal. This effect ends when you are removed from their body, or when you choose to end it. An unwilling target can end this effect freely by ripping you off of their body.",
    bonusCondition: "On every third 3",
    bonus:
      "Choose a trait for the armor:\n• Tough: All incoming damage is reduced by 1 (can be chosen multiple times).\n• Springy: The target can leap much higher and run much faster than either of you could alone.\n• Sharp: You can create blades to hurt anyone who touches or comes very close to the target for 1 Harm.\n• Sticky: The target cannot rip you off without taking 2 Harm. However, they can climb walls and hang off of surfaces at will.\n• Weighted: The target cannot move while you are attached to them, and weighs enough to require multiple others to lift them.\n• Form-Fitting: You spread yourself out in such a thin layer that the target looks completely normal, and can wear clothes over you in a normal way.\n• Quiet: The target's steps and movements become completely silent (they can still speak normally).",
    extraBonusCondition: "In addition, I'll Cover You gains",
    extraBonus:
      "On six or more 3s, immediately activate the Success effect of Living Armor with one Trait, without rolling and before any Harm is applied.",
    failure:
      "You lose control of your form on the way to an Armor shape and become a puddle of flesh. You are unharmed, but you will need to be carried like a thick liquid until an hour has passed. You may end this effect by making three successful Persistence rolls.",
    question: "When I enter a relationship...",
    questionBoxes: 3,
    answers: [
      { text: "I keep my interests top of mind.", code: "M1" },
      { text: "I commit completely to the connection.", code: "M6" }
    ]
  },

  L7: {
    code: "L7",
    title: "Lobby Walker",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Take a step into the parallel realm the Agency calls the Lobby.",
    quality: "Professionalism",
    success:
      "You enter the place where thoughts congeal, eventually, into Anomalies. The Lobby is physically 1:1 with Reality, but devoid of mundane life and filled with endless, unlimited color. You can move through this space like Reality, and return to Reality in your new position when the effect ends.\n\nYou can affect physical things in the Lobby (break objects, open doors, unplug cords, etc.) and they are similarly affected in Reality. You can remain for 7 minutes before anything notices you. Pass through a doorway or return to your entry point to return to Reality (otherwise only leave by using this ability again).",
    bonusCondition: "On every third 3",
    bonus:
      "Choose one:\n• Another target can come with you into the Lobby.\n• You can stay undetected an additional 7 minutes.\n• A target you brought with you will stay behind when you leave.",
    failure:
      "If you fail or remain beyond the allotted time, you and anyone you brought are targeted by Ripples—small, chaotic, dangerous amalgams hungry for Resonance that target you aggressively in swarms."
  },

  L8: {
    code: "L8",
    title: "Lost and Found",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Many things fall into the Lobby when they're not attended to. Watch the sky and snap your fingers.",
    quality: "Dynamism",
    success:
      "A small hole to the Lobby opens in the air where you're looking and a lost object falls. Roll a d4 to randomly determine the size of the lost object and decide what it is:\n1: Tiny / marbles, keys, candy / No Harm\n2: Handheld / weights, pets, knives / 1 Harm\n3: Huge / houses, inheritances, planes / 3 Harm\n4: Large / sofas, species, cars / 2 Harm\n\nYou may choose any object you've made vanish with I Swear I Just Had It appear in this way without rolling. Use the chart above to determine the amount of Harm the object is capable of dealing when it falls.",
    bonusCondition: "On every third 3",
    bonus: "You can move up or down one number on your roll (1 and 4 are not connected directly).",
    triscendence: "You may make any number of objects in the same category fall through the hole at once until you stop it.",
    failure: "You or an ally loses something important to the Lobby (GM chooses from anything the group is carrying or cares about)."
  },

  L9: {
    code: "L9",
    title: "Lost in the Crowd",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — whenever you step into a group of 6+ (or 15+) people, plus upgrade to Unbound.",
    quality: "",
    passive:
      "Any time you step into a group of six or more people, you immediately become every person in the crowd. You can see what they see, feel what they feel, direct them in small ways, and disappear, reappear, or use abilities anywhere inside or along the edge of the crowd instantaneously.\n\nAs long as you are in a crowd of fifteen or more people, you are impossible to Harm or target—but the people in the crowd are not.\n\nIn addition, when you succeed using Unbound, you may bring any amount of other people with you without spending any 3s."
  },

  L10: {
    code: "L10",
    title: "Untrustworthy",
    subtitle: "Sabotage Track",
    category: "anomaly",
    kind: "document",
    tone: "blue",
    metaVoice:
      "they aren't going to tell you, but I just got word the Agency has shut down the only good thing they ever did for you: the resurrection portion of your life insurance. like it or not, they've added this to your file:\nIf you don't want to leave now — which you can, remember the retirement option on [GO TO: X1] — I recommend picking up Dive from Siphon so you don't die forever.\nI know this seems like bad news, but for us it's huge. They've written you off entirely, which means you're fully in my Domain. Telling other Agents this next part is dangerous: if you're the read-out-loud type, you should read the rest of this yourself before you share it... we can smash the Agency and put part of the world back the way it's meant to be. -U",
    sections: [
      {
        heading: "Untrustworthy (Internal File)",
        body: "This Agent's Anomaly has obscured them from the Agency's vision and limited our control. When they die, they will no longer be returned to life. To avoid a crisis, the Agent is not to be notified and the other features of their Life Insurance Policy will continue to function as normal. We recommend their General Manager contrive circumstances leading to their elimination at the earliest possible opportunity."
      },
      {
        heading: "Sabotage Track (42 Spaces)",
        body: "Create a Sabotage Track for your Branch (42 spaces). Once all 42 spaces have been marked, a part of the Urgency is released and the Agency is expelled from your Branch and its region, ending your game of Triangle Agency (unlocks O8). Any Agent who learns about the Sabotage Track's existence and purpose in any way gains Sabotage and Repair:\n• Sabotage: If you have the Anomaly effect Untrustworthy, the Agency title Vice President or above, or the Reality effect Sharing the Spotlight, when you spend time on any track whose requirement you satisfy, in addition to all other effects, you may Mark 1 space on the Sabotage Tracker and describe what you have done to loosen the Agency's hold on Reality in your region.\n• Repair: When you spend time on any Track, you may erase 1 Mark on the Sabotage Tracker and describe what you have done to reclaim the Agency's hold on Reality in your region."
      }
    ],
    track: { name: "Sabotage Track", size: 42, completeGoTo: "O8" },
    goTo: ["X1"]
  },

  L11: {
    code: "L11",
    title: "Zero Sum",
    category: "reality",
    kind: "document",
    tone: "yellow",
    metaVoice:
      "HELLO PLAYER.\nYOUR IMMERSION IS BROKEN BY A SUDDEN JOLT OF CONFUSION. YOU ARE A CHARACTER, AND SO ARE THE RELATIONSHIPS YOU HAVE BEEN SPENDING TIME WITH. TO WHAT END?\n\"HORROR.\" THAT IS THE GENRE YOU HAVE INVITED UPON THESE PEOPLE. YOU WONDER: I KNOW THIS. BUT DO I KNOW THIS? ARE PLAYER AND AGENT THE SAME? IN A MOMENT THEY WILL NOT BE, BUT FOR THIS FLASH OF INSIGHT THEY ARE.\nIN THIS GAME, THERE ARE WINNERS AND THERE ARE LOSERS. YOU HAVE BEEN ASKED TO MAKE OTHERS INTO WINNERS. DOES THAT DOOM YOU TO LOSE? WHAT ABOUT THE PEOPLE WHO DEPEND ON YOU?\nWHEN ANOMALIES ARE DESTROYED NOBODY WINS. RATHER, NOBODY ELSE WINS. BUT PERHAPS THIS BODES WELL FOR YOU.\nIF YOU SEEK SAFETY AND CONTINUITY FOR THE ONES YOU CARE FOR, YOU WILL TAKE ADVANTAGE OF THIS ABILITY. GOODBYE PLAYER.",
    sections: [
      {
        heading: "Zero Sum",
        body: "If a mission concludes with an Anomaly's elimination, you can visit the place it was destroyed to absorb the lingering Resonance. When you spend time on your Reality, in addition to any other effects, you may choose a previously-eliminated Anomaly and activate one of the following (every Agent with Zero Sum can activate this ability a maximum of one time for each eliminated Anomaly):",
        bullets: [
          "Increase your maximum Quality Assurances in any combination of Qualities by 3",
          "Perform any combination of Practice or Be Known (if you have access to them) 3 times.",
          "Lower the current Loose Ends count at your Branch by 9."
        ]
      }
    ]
  }
});
