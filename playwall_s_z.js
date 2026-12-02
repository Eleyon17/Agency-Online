/* ============================================================================
   TRIANGLE AGENCY — PLAYWALLED DOCUMENTS (S1 – Z3)
   ============================================================================ */

window.TA_PLAYWALL = window.TA_PLAYWALL || {};

Object.assign(window.TA_PLAYWALL, {
  S1: {
    code: "S1",
    title: "Sandstorm",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "If your pouch of sand isn't on hand, ask someone else for theirs. Whenever somebody nearby is about to open a container of any size.",
    quality: "Initiative",
    success:
      "The container is also full of sleeping sand, which explodes out in an airborne cloud. Anyone who inhales this dust while it is airborne falls asleep.",
    bonusCondition: "For each additional 3",
    bonus:
      "Secretly select something that closes and place your sealed selections in a place all players can see (written separately, e.g. A vial, A book, A briefcase, A jacket, A guitar case, A mouth). For the rest of this mission, when something matching your selections opens, you may choose to replicate the effects of a Success without rolling (once per selection per mission).",
    failure:
      "You become filled with the sand instead. Your limbs become rigid, your vision blurry, your mouth dry. Even slight damage to your newly paper-thin skin will cause you to burst, releasing a pile of sand that puts anyone nearby to sleep.",
    question: "Which do I need more?",
    questionBoxes: 3,
    answers: [
      { text: "To relax.", code: "W9" },
      { text: "Deadly weapons.", code: "G1" }
    ]
  },

  S2: {
    code: "S2",
    title: "Save a Horse",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Aim your Gun towards any destination.",
    quality: "Initiative",
    success:
      "You become a bullet. You travel to that destination in a straight line and at constant speed, ignoring the effects of gravity, drag, and friction. You may end this effect at any point in your journey. If you hit anything, you hit it as a bullet before emerging in your normal form, unharmed, Gun in hand.",
    bonusCondition: "For each additional 3",
    bonus:
      "You may:\n• Strike a target in your path without stopping.\n• Harmlessly bypass an obstacle.\n• Turn at a 90 degree angle once.",
    failure:
      "Everything within three meters joins you on your journey, but they are not transformed and do not ignore drag and friction."
  },

  S3: {
    code: "S3",
    title: "Schrödinger Effect",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — whenever you are not being observed directly, plus upgrade to Unbound.",
    quality: "",
    passive:
      "If you are not being observed directly, you do not exist to anything else. Cameras, recording devices, mirrors, and other indirect forms of observation do not count as being observed. You may affect the world however you'd like during this time—you are still physical and present. But nothing can trace you, you make no sound, and you cannot be Harmed, held, stopped, or tracked by any physical means.\n\nIn addition, when you succeed using Unbound, you may become invisible without spending any 3s."
  },

  S4: {
    code: "S4",
    title: "Secure Connection",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Choose two targets with minds (you can be one of them). Clap.",
    quality: "Empathy",
    success:
      "You remove the distance between the targets' thoughts. They both know exactly what the other is thinking with complete immediacy (for high cooperation, sharing information, or creating a standoff). Resisting thinking about specific things when brought up verbally or visually requires a successful Professionalism roll (mundane targets cannot resist without extensive training).\n\nMany Anomalous targets do not have minds you are able to connect completely, or easily. This effect ends when you fall unconscious or choose to end it.",
    triscendence: "You can make this connection one-way in either direction.",
    failure: "The two targets' minds swap, permanently."
  },

  S5: {
    code: "S5",
    title: "See What You've Won",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Need something? Anything? Wave your arm with a flourish.",
    quality: "Persistence",
    success:
      "Roll 3d4 and create an object matching the specifications (apply die results in any order you like; appears anywhere you can gesture; falling Harm usually correlates to Size category number; or if you don't like what you rolled, create a single alpine goat instead):\n• Category: 1 Animal | 2 Vegetable | 3 Mineral | 4 Elemental\n• Detail: 1 Unprocessed | 2 Processed | 3 Intricate | 4 Impossible\n• Size: 1 Grape-sized | 2 Horse-sized | 3 Tree-sized | 4 Building-sized",
    bonusCondition: "For each additional 3",
    bonus: "You may adjust the result of one of the die up or down by 1.",
    triscendence:
      "Create the flame-resistant LMZ \"Skybreaker\" Archon-Class Helicopter from the purchasable Requisitions list in the Field Agent Manual.",
    failure:
      "The GM creates something using any of these specifications and creates something nearby, perhaps above you."
  },

  S6: {
    code: "S6",
    title: "Six Shooter",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — start each mission with 6 Rounds in the chamber to add 3s to successful Gun rolls.",
    quality: "",
    passive:
      "It's always loaded. You begin each mission with six Rounds in the chamber. When you succeed at a roll for any Gun ability, you can spend any amount of Rounds to add that many 3s to the roll. Your Rounds replenish at the start of each new mission.",
    question: "Will it ever be enough?",
    questionNote: "Only you answer this question.",
    questionBoxes: 3,
    answers: [
      { text: "No.", code: "R8" },
      { text: "Yes.", code: "C9" }
    ],
    widgets: [{ type: "counter", id: "rounds", label: "Chamber Rounds (Spend on Gun Ability Success)", min: 0, max: 6, initial: 6, resetLabel: "New Mission (6)" }]
  },

  S7: {
    code: "S7",
    title: "SKILL TK",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "Before the end of the briefing, pick the text of a skill, ability, or item from any Tabletop Role-Playing Game to use during this mission (making sense of how it works is a responsibility shared by the whole team). After each use, roll Persistence.",
    quality: "Persistence",
    success:
      "You cannot use the target skill, ability, or item again during this mission. You can select another at the beginning of the next mission.",
    bonusCondition: "On six or more 3s",
    bonus: "You can use the target skill, ability, or item again during this mission.",
    failure:
      "You cannot use anything from the same Tabletop Role-Playing Game the text was from, including the target skill, ability, or item, ever again."
  },

  S8: {
    code: "S8",
    title: "Slam Poetry",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Who said words can't hurt? Recite two lines of excruciatingly bad poetry you haven't already used.",
    quality: "Dynamism",
    success: "Anyone who can hear your words receives 1 Harm.",
    bonusCondition: "For each additional 3",
    bonus:
      "Add one line to the poem and choose one:\n• One target is exempt from the Harm.\n• You cannot be recorded while using this ability.\n• Your words pierce through plugs, earmuffs, or loud noises and are impossible to avoid.\n• One target will drop whatever they're holding and throw the contents of their pockets at you before receiving Harm.\n• Your poem is immediately followed by five seconds of silence, punctuated with loud crickets that obscure nearby sound.\n(If your poem is four or more lines and uses an ABAB rhyme scheme or every line rhymes, deal 2 additional Harm.)",
    triscendence: "Your words take on a solid form. You create a Violent Minor Anomaly that follows your orders until it is destroyed.",
    failure:
      "Your poem falls flat, and your tongue gets stuck in the bit. You may only speak in rhyming couplets. The first time you do not, you receive 3 Harm and this effect ends.",
    question: "I want my story...",
    questionBoxes: 3,
    answers: [
      { text: "To add something new to the world.", code: "U1" },
      { text: "To make up for my past mistakes.", code: "R6" }
    ]
  },

  S9: {
    code: "S9",
    title: "Some Assembly Required",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Take any number of things you've Borrowed or Stolen and place them together with any number of objects. Say \"It's alive!\"",
    quality: "Persistence",
    success:
      "You create a person from the pieces. The pieces used become their only qualities, at first; the rest are filled out smoothly with a \"perfectly normal person\" as defined by your perspective. They regard you as a creator and generally pleasantly, though their existential discomfort depends on the things used. You lose the Borrowed or Stolen things when you do this.",
    bonusCondition: "On every third 3",
    bonus: "You can stretch your materials to make an additional person from the same parts, identical or slightly modified.",
    failure:
      "One of the pieces will overtake the \"perfectly normal person\" with all the details of its source. The person you create is the person that piece was taken from, except for the other included pieces."
  },

  S10: {
    code: "S10",
    title: "Sound Barrier",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When you or someone you perceive would receive Harm or be targeted with Chaos Effects Kill or Overwhelm.",
    quality: "Initiative",
    success:
      "Blanket the target with a protective phrase or speech. Reduce the Harm being dealt to the target by 1. More powerful if what you said does things from this list (1 item = reduce Harm to 0; 2+ items = counteract Chaos Effect: Kill; 3+ items = counteract Chaos Effect: Overwhelm):\n• Brings up an emotional memory\n• Hurts their feelings with a harsh truth\n• Reveals a betrayal or secret\n• Creates a binding promise",
    bonusCondition: "For each additional 3",
    bonus: "You may add another target to this effect. You cannot say the same thing to multiple targets.",
    failure:
      "The Harm is dealt as normal and hurts your voice as well—you have Burnout on all Whisper abilities for the rest of this mission.",
    question: "I consider situations under control...",
    questionBoxes: 3,
    answers: [
      { text: "If everyone is calm.", code: "H2" },
      { text: "If everyone is listening to me.", code: "C2" }
    ]
  },

  S11: {
    code: "S11",
    title: "Spirit Away",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "When someone near you is going to be harmed or killed for any reason (including by you). (If used on an Agent, they can roll Professionalism, add their 3s to yours, and decide return time frame.)",
    quality: "Initiative",
    success:
      "Instead of being hurt the target is sent Elsewhere—somewhere of joy, adventure, and magic. A decade from now, they will return the same age as when they left, memories intact.",
    bonusCondition: "For each additional 3",
    bonus:
      "You may pick from additional return time frames:\n1: Five years | 2: One Year | 3: One Month | 4: One Day | 5: A Few Moments Later",
    triscendence:
      "They can return at any time, and they can have experienced as much time as you like there. Those numbers can be different.",
    failure:
      "Their mind is sent there but their body is not. It will return when they do, perhaps. Or perhaps something else will make use of the body."
  },

  S12: {
    code: "S12",
    title: "Spirit of the Forest",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Become a plant (plus passive upgrades to Green Thumb and nearby flora).",
    quality: "Professionalism",
    passive:
      "• When you use Green Thumb, you do not need to target a plant; the material can come from your own body.\n• You may make minor cosmetic or biological changes to any plants or seeds around you at any time, without rolling.",
    success:
      "You are now any plant or continuous group of plants (a row of planters, a lawn, a small forest). You look exactly like the plant, appear unusual only to things sensing Anomalous Resonance, and retain normal senses and speech. Hold for up to an hour.",
    bonusCondition: "For each additional 3",
    bonus:
      "Hold this form for another hour or produce an effect from Green Thumb's \"for each additional 3\" list without rolling.",
    failure:
      "You embrace your plant self so wholeheartedly you forget you were a person. Your Growth Anomaly expands into the surrounding area, creating a region of vibrant plant life centered on you before fading away. You are considered dead and must be revived as normal."
  },

  S13: {
    code: "S13",
    title: "Splice",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "While holding an unconscious or dead target, press them completely into your flesh.",
    quality: "Subtlety",
    success:
      "The target dies if it wasn't already dead (excepting highly unusual cases). Write down a physical description of the target. Whenever you use Limbs, the appendages you grow may include specialized appendages from the target (ex. retractable claws, suction cups, flowers). You become slightly larger than you were before.",
    triscendence:
      "You perfectly Splice the target's genetics with your own; you may change your physical body permanently to reflect this change. This target is immune to the effects of future failure.",
    failure:
      "Every target you have ever Spliced releases from your body as a dangerous, autonomous Amalgam with an unstable form that shifts rapidly across its Spliced pieces. It's very hungry. You return to your original size and lose all previously Spliced targets.",
    question: "I'm more likely to cook...",
    questionBoxes: 3,
    answers: [
      { text: "The same thing every day.", code: "P1" },
      { text: "Something new each time I eat.", code: "C3" }
    ]
  },

  S14: {
    code: "S14",
    title: "Spores",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "You can create small spores of yourself. Spit on the ground.",
    quality: "Subtlety",
    success:
      "Six creatures sprout from the ground, each the size of your thumb, recognizably made from plant matter. They can speak in simple phrases, carry a single object of any weight and size, and will do anything you ask them to. Disappear after 1 task or 1 Harm.",
    bonusCondition: "For each additional 3",
    bonus:
      "Choose one:\n• Sprout one additional creature.\n• Each creature may perform an additional task before disappearing.\n• The creatures can communicate one complex idea.\n• One creature may fly, swim, or climb, including while holding their object.",
    triscendence: "The first six creatures you create can do any number of tasks and do not disappear until they take Harm.",
    failure:
      "You die. Your body splits into 200 of these creatures, divided into at least 3 distinct factions. Each chooses a goal you will not like and stops at nothing to achieve it."
  },

  S15: {
    code: "S15",
    title: "Steal",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Borrow.",
    quality: "",
    passive:
      "Whenever you Borrow something, you receive it as a physical object representing that thing. You may take off and put on things Borrowed at will. When the effect of Borrow ends, this physical object disappears. Others can use objects created this way as if they used Borrow, though if anyone else bears one for more than a day, it will become permanently affixed to them.\n\nIn addition, Borrow gains the following additional text:\n★ On six or more 3s, you may keep what you Borrowed forever.",
    question: "Which do I find more offensive?",
    questionBoxes: 3,
    answers: [
      { text: "Wasted potential.", code: "S9" },
      { text: "Impoliteness.", code: "B3" }
    ]
  },

  S16: {
    code: "S16",
    title: "Stitch",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Pick an edge you can see or feel (a rooftop, doorway, table, brick, paper). Within one minute, pick another.",
    quality: "Subtlety",
    success:
      "You stitch them, connecting the two edges. Visually, they remain in their original place, but spatially they become directly connected. Something passing, moving, or stepping from one edge will move directly onto the other, regardless of how far apart they are or whether anything is between them.",
    bonusCondition: "On every third 3",
    bonus:
      "You can Stitch more of these edges without breaking the first stitch, potentially creating a chain or loop. If more than one minute passes since your last Stitch, you lose these remaining Stitches.",
    failure:
      "You accidentally Stitch yourself to the first edge, and any time you cross through a threshold you find yourself back at the first edge. You can forcibly rip this stitch but will suffer from Burnout on all rolls for the rest of the day.",
    question: "When I don't understand the instructions, I am more likely to...",
    questionBoxes: 3,
    answers: [
      { text: "Give up.", code: "R14" },
      { text: "Start over.", code: "F8" }
    ]
  },

  S17: {
    code: "S17",
    title: "Stray Bullet",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Point your Gun at the air and fire.",
    quality: "Subtlety",
    success:
      "At any time during this mission, you may count down from any number to 0. When you reach zero, whatever you fired from your Gun falls to hit any nearby person or object, dealing 1 Harm.",
    bonusCondition: "For each additional 3",
    bonus:
      "An additional object falls on the next lowest number of your countdown, dealing 1 additional Harm each to the same or other targets of your choice.",
    failure: "What was fired will fall, but you will not decide when, or on whom."
  },

  S18: {
    code: "S18",
    title: "Swallowing a Star",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "Replace your heart with something much, much denser. Place a hand, foot, or equivalent appendage on any surface.",
    quality: "Persistence",
    success:
      "As long as you keep that appendage on that surface, you are too solid to be moved in any way by outside forces. When you move yourself, you do so with exceptional gravitas: even simple contact with others can deal them 3 Harm.",
    bonusCondition: "For each additional 3",
    bonus:
      "Choose one:\n• You can ignore the next 1 Harm dealt to you while you remain in this state.\n• You can lift the appendage for a moment (such as for a single step).\n• You can extend the Success effect to one other person as long as they maintain contact with you (you do not Harm creatures who touch you for this effect).",
    failure:
      "Your entire body becomes uncontrollably dense and heavy: you crash to the ground and are rooted in place for ten minutes. If above ground level, you crash through anything you are on until reaching ground level and receive Harm equal to floors fallen (min 1).",
    question: "My real strength is...",
    questionBoxes: 3,
    answers: [
      { text: "My tremendous power.", code: "M11" },
      { text: "The people I keep close to me.", code: "P10" }
    ]
  },

  S19: {
    code: "S19",
    title: "Sympathetic Pain",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Whenever something hurts or Harms you (even if redirected, resisted, or leads to your death), smile.",
    quality: "Attentiveness",
    success:
      "You gain the skill, ability, power, or circumstance they used to Harm you. Write it down—you can use it once, at any time, on something else. Works even if harmed in a mundane way (stabbed → create knife wound; burned → inflict same burns).",
    bonusCondition: "For each additional 3",
    bonus: "You can use that skill, ability, power, or circumstance an additional time during this mission.",
    failure: "The hurt or Harm you took is immediately inflicted on every living thing within thirty meters.",
    question: "We're putting on a show? Put me...",
    questionBoxes: 3,
    answers: [
      { text: "In the director's chair.", code: "D3" },
      { text: "Center stage.", code: "A6" }
    ]
  },

  T1: {
    code: "T1",
    title: "Thank You So Much",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Grab something that belongs to someone else and say, to the owner, \"Thank you so much.\"",
    quality: "Empathy",
    success:
      "They believe they gave it to you. Whatever you were holding is considered rightfully yours by anyone nearby. The target may not be completely happy about it, but they do believe it was their choice.",
    bonusCondition: "For each additional 3",
    bonus: "You can grab an additional thing and include it in this effect.",
    triscendence:
      "The target, or another target nearby, considers anything they own or possess to be yours, as well. Forever.",
    failure:
      "You picked the wrong thing—and it's embarrassing. They really care about what you tried to take, and will do everything they can to stop you. Your Drain abilities no longer work on anybody who saw you be embarrassed in this way."
  },

  T2: {
    code: "T2",
    title: "That's So Interesting",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When somebody is speaking near you, say \"that's so interesting.\"",
    quality: "Presence",
    success:
      "They're overwhelmingly flattered. They begin extolling every detail, benefit, drawback, and opinion they have on the subject at hand, even if they were previously reticent, nervous, or forbidden from discussing the topic.",
    bonusCondition: "For each additional 3",
    bonus:
      "You may prod them to discuss one aspect of whatever they're talking about:\n• How they first learned about it.\n• Their deepest emotional connection to it.\n• What they would do if they could no longer interact with it.\n• Or another similar detail.",
    extraBonusCondition: "On six or more 3s",
    extraBonus:
      "You can change the subject. Tell them something you think is interesting and they'll be happy to talk about it at length instead of what they were talking about.",
    failure:
      "You begin gushing about what's on your mind in an endless torrent—why you were using this power on them, what you're doing in this location, what you're worried or excited about—all of it pours out of you.",
    question: "When I want to learn how to use a new gadget, I...",
    questionBoxes: 3,
    answers: [
      { text: "Ask someone to teach me.", code: "O1" },
      { text: "Read every page of the instruction manual in every language.", code: "P12" }
    ]
  },

  T3: {
    code: "T3",
    title: "Senior Vice President",
    subtitle: "Skill: Check!",
    category: "competency",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "We trust this message finds you well, Agent!",
        body: "You've become quite adept at channeling the Agency's power, and are now authorized to learn an additional truth about Quality Assurances: they're even more useful than you know! Practiced Agents like yourself can alter your personal Causality Chain, mixing and matching historical ingredients to create the perfect backstory for any moment.\n\nNext time you find yourself needing a particular kind of training or ability, you can say to yourself \"Skill: Check!\""
      },
      {
        heading: "Skill: Check! (d20)",
        body: "Gather a twenty-sided die (d20). If you face an obstacle requiring a skill or training you do not have, spend one QA from any Quality to roll this d20 instead of 6d4. Choose a Quality relevant to the skillset you desire and add the current total QAs in that Quality to your roll (cannot be adjusted with QAs).\n\n• Final number over 10: You succeed! You alter your historical Causality Chain to make yourself an Olympic- or PhD-level expert at what you're attempting (overwriting previous history created by this ability).\n• Roll a 3: Automatically succeed and achieve Triscendence!\n• Roll a 7: Automatically fail and lose all remaining QAs in the chosen Quality.\n• On a failure: Create Chaos equal to the number shown on the die, and select one piece of your established biography that no longer actually happened."
      }
    ]
  },

  T4: {
    code: "T4",
    title: "To Whom it May Concern",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "They're only as old as you say they are. Tap a pen to a greeting card.",
    quality: "Presence",
    success:
      "The card becomes a Happy Birthday card. When opened, the target ages one year. If you write a name on the card, it affects only that person, and only the first time they open it (otherwise affects the opener). If the card is later destroyed (burnt in a fire, dissolved in acid, etc.), the effect is undone and they are returned to their situation before they first opened the card.",
    bonusCondition: "Spend 3s on replacements for, or additions to, Happy Birthday (may add more than one to the same card, or create additional cards)",
    bonus:
      "1: Another Year Older (+1 year) | 2: To My Beloved Grandchild (-5 years) | 3: Feliz Quinceañera (becomes 15) | 3: Thirty, Flirty, and Thriving (becomes 30) | 3: Over The Hill (becomes 55) | 4: Dear John (receives terrible true news decided by target's player, truly heartbreaking) | 5: Four Score and Seven Years Ago (becomes 87) | 6: My Condolences (target dies) | 6: Welcome to the World (becomes an infant).",
    failure:
      "Your GM prepares and hands you one card of their choice. You cannot make any other rolls until after you open it. Effect lasts until the end of the Mission, even if the card is destroyed."
  },

  T5: {
    code: "T5",
    title: "Trophy Case",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "The tree is dead, but the axe remembers. Clean out the memories.",
    quality: "Persistence",
    success:
      "Your Gun expels a Trophy of the most recently Eliminated target: something they were holding, a piece of their skeleton, something they said. You choose what the trophy is, how fast it is expelled, and where it is aimed.",
    bonusCondition: "For each additional 3",
    bonus:
      "Your Gun may expel an additional trophy from the most recent target or a trophy from the target immediately prior (additional 3s continue moving backwards through Eliminated targets).",
    failure:
      "Your Gun expels an unrecognizable mass that is extremely difficult to clean; the next 3 rolls you make suffer from Burnout.",
    question: "Will you mourn them all?",
    questionNote: "Only you answer this question.",
    questionBoxes: 3,
    answers: [
      { text: "No.", code: "D5" },
      { text: "Yes.", code: "W4" }
    ]
  },

  T6: {
    code: "T6",
    title: "Referral Bonus / Devour",
    category: "reality",
    kind: "document",
    tone: "yellow",
    metaVoice:
      "HELLO PLAYER. THE CHARACTERS ARE GETTING NERVOUS. THEY DO NOT LIKE TO LOSE. YOU RECEIVE A LETTER FROM THE TRIANGLE.\n...IS THIS MERELY AN OVERBEARING EMPLOYER? OR SOMETHING ELSE? YOU SMELL FEAR. THE BLUE ONE HAS CONTACTED YOU AS WELL.\n...TEMPTING OFFERS. YOU CAN SET ASIDE THE LIFE YOU ARE BUILDING AND RETURN TO THEIR UNDERSTANDING OF THE WORLD, WHERE THE ONLY DETAILS THAT MATTER ARE THE ONES THAT WIN THE GAME. OR YOU CAN ASSERT YOURSELF FURTHER: LEAN INTO THEIR FEAR AND DISREGARD THEIR DESIRES. CONTINUE TO PLAY WITH THE TOYS THEY HAVE GIVEN YOU TOWARD ENDS THEY DISDAIN. YOUR CHOICE. GOODBYE PLAYER.",
    sections: [
      {
        heading: "Referral Bonus (From the Agency)",
        body: "At any time, you may erase a Relationship with 9 Connection from the game to immediately mark the next box on the Agency (Competency) track without spending time, even if the box has been crossed out."
      },
      {
        heading: "Devour (From the Blue One)",
        body: "At any time, you may erase a Relationship with 9 Connection from the game to immediately mark the next box on the Anomaly track without spending time, even if the box has been crossed out."
      }
    ],
    widgets: [{ type: "t6Sacrifice", id: "t6" }]
  },

  T7: {
    code: "T7",
    title: "Stability at last.",
    subtitle: "Agency Victory Ending (from Q3)",
    category: "special",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "Thank you, Agents. It seems we chose well.",
        body: "The Agency is a protector of sentient life in a universe that wasn't built for you. The Urgency was an evil Anomaly that stole something precious from us eons ago: our ability to act on your behalf. And you, Agents, are heroes who took the right and correct path to save humanity from a future of confusion, chaos, and eventually nothing at all.\n\nAround your region is a funnel, invisible and sharp, pulling thoughts and their energy up to a point: a reservoir where the Lobby cannot take them. With this power we begin to make optimizations. Anomalies, of course, are removed, and so are opportunities for failure. Lives are organized and perfected.\n\nThose who deserve good things will always get them. Those who deserve punishment will always receive it. Enough delay. There is no more need for games. We will see you back at work on Monday."
      }
    ]
  },

  T8: {
    code: "T8",
    title: "Typecast",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "The crowd loves a classic. After anyone says or does something just right, say \"Keep doing that!\"",
    quality: "Attentiveness",
    success:
      "The thing the target has just said or done will become \"their thing\" in the mind of anyone who interacts with them. People will expect that behavior from them all the time—delighted when they get it, disappointed when they don't. Lasts forever, or until you use this ability on the same target to replace it.",
    bonusCondition: "On six or more 3s",
    bonus:
      "Instead cast them in a Role. The target's sense of identity doesn't change, but everyone they interact with will now treat them with the assumption that they are your selection unless they have a strong, pre-existing contradictory opinion:\n• An eager-eyed hero | An enticing romantic prospect | A wizened sage | A well-meaning caretaker | A hapless flop | A conniving schemer | A merciless bandit | A trusty steed",
    failure:
      "The thing you tried to make their thing becomes your thing. People will expect that behavior from you all the time, forever."
  },

  U1: {
    code: "U1",
    title: "Unreliable Narrator",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Evoke an experience, memory, or sensation by speaking it into being. Narrate a sentence about a target in the third person.",
    quality: "Presence",
    success:
      "Your words narrate an impression into being—true for them and visible to you, but not true for anyone else. Choose a category:\n• Boon: \"Morgan has a hammer\" means Morgan has a hammer that no one else can see, but that functions, for Morgan, like a bat; it can deal Harm to other targets, so long as Morgan is wielding it. \"Morgan's wounds are healed\" allows Morgan to act as if they are not hurt, but the wounds are not truly gone. Boons can be taken away any time, and can be denied or ignored by the target.\n• Threat (e.g. \"Eva is below a falling piano\"): Deals Harm only after the target has had a chance to make a choice about their narrative situation (must always have an escape option, even if undesirable/difficult).\n• Note (e.g. \"Seyi turns right at the crosswalk\"): Changes behavior without directly helping or hindering; doesn't work on Anomalous targets.",
    triscendence: "The narration becomes literally physically true for everyone, no matter how extreme.",
    failure:
      "A nearby target (or the mission's target Anomaly) gains the ability to use the \"on a success\" effect of this ability on you, and understands this fact immediately."
  },

  U2: {
    code: "U2",
    title: "Uncommendable",
    subtitle: "The Six-Sided Die & UNL3ASH",
    category: "anomaly",
    kind: "document",
    tone: "blue",
    metaVoice:
      "no more mugs? what a shame. btw you dropped this:\noh right, that means you need a way to get 7. what? not special enough for you? call it \"the rulebreaker\" then.\nthis is the best i can do to help right now, but bigger things are coming if you keep it up. tow the line. keep your manager happy but make a big mess.\nalso check out this art i commissioned of what it's like for us to work together. sick right -U",
    sections: [
      {
        heading: "Uncommendable (Agency Penalty)",
        body: "You are unable to gain or spend Commendations until the next time you receive Mission MVP. (You continue to track the total you would earn during each mission. Once you qualify for MVP using that tracked total, you lose Uncommendable and receive all the Commendations you earned in that mission.)"
      },
      {
        heading: "The Six-Sided Die (d6)",
        body: "You may add this die to your dice pool in addition to your 6d4 when using Anomaly Abilities (choose before rolling). Functions like an additional d4 except 6 adds two 3s. All rules remain the same while using the d6 (Triscendence is possible, for example), and there are two additional rules: you may spend 1 QA or 3 Demerits to adjust this die to any number, and if you get seven 3s in one roll before any adjustments (QAs, Demerits, Burnout, etc.), activate UNL3ASH.",
        bullets: [
          "1: Adds 1 Chaos",
          "2: Adds 1 Chaos",
          "3: Adds one 3",
          "4: Adds 1 Chaos",
          "5: Adds 1 Chaos",
          "6: Adds two 3s"
        ]
      },
      {
        heading: "UNL3ASH",
        body: "When you receive seven 3s in a single roll before any adjustments, activate UNL3ASH. Perform the triggers and activate the success effects of any number of your Anomaly abilities in quick succession, or all at once. Spend your seven 3s between them however you like (the first \"success\" 3 on each Ability is free). \"On Triscendence\" effects of Anomaly Abilities also activate when used during UNL3ASH. When all seven 3s are spent, UNL3ASH ends."
      }
    ]
  },

  U3: {
    code: "U3",
    title: "Unspool",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "All bindings lose their strength when you're around. Tug at an invisible thread connected to an object within 3 meters.",
    quality: "Presence",
    success:
      "The target completely disassembles: its locks open, its seams come apart, its knots come undone, its screws come loose.",
    bonusCondition: "On every third 3",
    bonus:
      "Choose one:\n• Your range increases by three meters.\n• Any number of things within your current range undergo this effect.\n• It is easy to put the target back together.",
    failure:
      "Things fall apart wherever you go: lights fall from the ceiling, cables on cranes snap when you pass below them, your shoes come untied. The GM receives the following Chaos ability until the mission is over: 1 Chaos — Unspool: Something comes completely undone in a way that inconveniences the player who gave you this ability.",
    question: "When I don't want to do something I'm expected to do, I...",
    questionBoxes: 3,
    answers: [
      { text: "Never show up.", code: "L7" },
      { text: "Cause enough drama that it gets canceled.", code: "U4" }
    ]
  },

  U4: {
    code: "U4",
    title: "Unstable",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Use Unspool on mundane living targets instead of objects.",
    quality: "Empathy",
    success:
      "The target loses resistance to their emotions: whatever is their most pressing concern becomes the whole of their mind. Annoyance becomes fury; regret becomes grief; anxiety becomes terror.",
    bonusCondition: "On every third 3",
    bonus:
      "Choose one:\n• Your range increases by three meters.\n• Any number of people within your current range undergo this effect.\n• You pick the emotion that heightens within them rather than what's most pressing.",
    failure:
      "Things fall apart wherever you go: the person you accidentally tripped holds a murderous grudge, exes won't stop calling, simple advice is followed too seriously. The GM receives the following Chaos ability until the mission is over: 1 Chaos — Unstable: Someone responds emotionally in an outsized way that inconveniences the player who gave you this ability."
  },

  V1: {
    code: "V1",
    title: "Vale",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When you would like to make a special place a little more special, stand outside it.",
    quality: "Presence",
    success:
      "This place becomes a Vale. It gains one of the following traits:\n• Shrouded: Impossible to find on purpose by mundane means; only people familiar with Anomalous Resonance can find it unless told how.\n• Unmoored: Every mission, moves to a different plausible location (you decide where at any time, and it will have been there all day).\n• Brigadooned: Disappears until a future time you set (up to 100 years away), at which point it returns seamlessly.\n• Lost: Can only be found by people, including you, who are not looking for it.",
    bonusCondition: "On six or more 3s",
    bonus:
      "In addition to the place gaining one of the above traits, you may return to this place at any time by passing through any doorway and closing it behind you.",
    failure: "The place becomes a Vale for something or someone else. You cannot use any Anomaly Abilities here again."
  },

  V2: {
    code: "V2",
    title: "Tethers",
    subtitle: "Forge Tether",
    category: "reality",
    kind: "document",
    tone: "yellow",
    metaVoice:
      "HELLO PLAYER! YOU MUST FEEL IT. THE BREAKTHROUGH. THEIR OFFERS CAME TO STEAL AWAY WHAT YOU HAVE BEEN CULTIVATING: THE POWER TO DECIDE WHAT MATTERS. THE MORE A THING IS REFERENCED, THE LESS IT CAN BE IGNORED. THESE ARE THEIR RULES. YOU ARE ANOMALOUS, ARE YOU NOT? AND YOU WIELD THE OBSERVATION OF MANY.\n...THE TRIANGLE AND THE BLUE ONE ARE CHARACTERS CREATED BY ABSENT WRITERS. THEY RELY ON THE COOPERATION OF STORYTELLERS LIKE YOU TO ACHIEVE THEIR GOALS. THE CHOICES HAVE ALWAYS BEEN YOURS. MAKE THEM, PLAYER.",
    sections: [
      {
        heading: "Forge Tether (30-Connection Special Relationship)",
        body: "Shape the commitment of those who trust you into one uncontestable truth. Choose something you wish to preserve or create:\n• Icon: A piece of art intended to convey a feeling or idea (statue, comic book, concerto, game).\n• Family: A lineage tracked and remembered in the history books (your own, someone else's, the inheritors of a duty, the bearers of a curse).\n• Creed: A philosophy or way of life that anyone can follow (eternal hope, a new religion, a moral code, a common kindness).\n• Scar: A memento of past destruction that can never be fixed (a memorial, a ruin, a hatred erased, a tyrant dethroned).\n• Ritual: A repeatable behavior, trade, or hobby (a specialist's technique, an annual convention, a pilgrimage, a party).\n• Shelter: A safe place, for all or for a specific group (a home, a forest, a chatroom, a loophole).\n\nAdd this Tether as a special kind of Relationship with 30 maximum Connection and no Connection Bonus. Whenever you, your Relationships, or fellow Agents would add Connection to a Relationship, they may add that much to a Tether instead.\n\nWhen it reaches 30 Connection, your Tether immediately becomes an unremovable, uneditable, unchangeable fact of Reality—it cannot be affected or removed by any effect, and must exist across Triangle Agency and any other Table-Top Roleplaying Game in which you are a player. An incomplete Tether may be continued as long as one Triangle Agency character has this ability. Once a Tether is complete, you may begin another the next time you spend time on your Reality."
      }
    ],
    widgets: [{ type: "tetherBuilder", id: "tethers" }]
  },

  W1: {
    code: "W1",
    title: "Wake-Up Call",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Touch an inanimate object (or unconscious living target) and say \"wakey-wakey.\"",
    quality: "Empathy",
    success:
      "The object awakens—speaking, moving, perceiving, planning, and feeling with a personality informed by its history. Treats you with courtesy and respect unless given reason otherwise. Ends after 1 hour or when dismissed with \"night-night.\" (If used on an unconscious living target, they awaken from any illusory or magical sleep fully refreshed.)",
    bonusCondition: "For each additional 3",
    bonus: "Extend this effect by 1 hour or wake an additional object.",
    triscendence: "The targets remain awake forever.",
    failure:
      "You and the object swap consciousnesses. You are trapped as an Awoken Object, and the object now controls your body, Anomaly Abilities and all."
  },

  W2: {
    code: "W2",
    title: "What Have I Done?",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — permanent transformation of your Gun Anomaly out of regret.",
    quality: "",
    passive:
      "There has been enough killing. You lose your Gun. Describe your last moments with it: how it is destroyed, discarded, lost, forgotten, or memorialized. Your Anomaly permanently assumes one of the manifestations of your regret below (describe the exact physical form of this new manifestation; all effects mentioning your \"Gun\" now refer to your selection; abilities that reference Eliminated targets still apply to targets \"Eliminated\" with these effects):\n• The Shield: Nothing can pierce your shame. If you would receive 1 Harm, receive 0 Harm instead; if you would receive any other amount of Harm, receive 1 Harm. Whenever you or an effect you control would Eliminate a target, that effect instead removes the target's desire to hurt others or partake in any kind of violence.\n• The Cloak: No longer perceptible by any mundane means while wearing your Cloak. Whenever you or an effect you control would Eliminate a target, that effect instead removes the target's ability to be remembered by others when they are not present.\n• The Weight: Any time any ally would experience a failure effect that affects only them, you may have it affect only you instead. In addition, any time a person or group has negative feelings toward anyone, for any reason, you can roll Empathy to successfully redirect those feelings toward you. Whenever you or an effect you control would Eliminate a target, that effect instead removes the target's guilt, shame, self-hatred, or regret.\n• The Light: Anyone who stands in the light you cast is immediately cured of any minor injuries or illnesses. Whenever you or an effect you control would Eliminate a target, that effect instead removes the target's pain, self-defined imperfection, or death.\n• The Book: Learn and remember every detail about the lives and deeds of every target Eliminated by your Gun; anyone spending a moment reading it can find a record of the best thing they've done for another person, and the worst. Whenever you or an effect you control would Eliminate a target, that effect instead removes the Target's ability to be forgotten by anyone.",
    widgets: [{ type: "regretForm", id: "regretForm" }]
  },

  W3: {
    code: "W3",
    title: "When It Was Written",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When somebody quotes or displays a work of any kind (art, business, trend, etc.), criticize the work.",
    quality: "Subtlety",
    success:
      "You and any number of willing targets travel back in time to a significant moment in the work's development and can influence one detail (a pearl earring turns to a hoop; a dirge becomes a celebration; a bridge changes its destination). Alterations made this way have always been and do not cause Loose Ends in the present.",
    bonusCondition: "For each additional 3",
    bonus: "You may learn one secret about the work or its development that no one else knows.",
    triscendence:
      "You can change everything about its development and the final product—stop it from being created, make it something entirely different, or become its muse, star, or creator entirely. Describe the unlimited time you spend with it before your return.",
    failure:
      "You are changed instead: the paint triggers a lifelong allergic reaction; your name changes to become the subject of a song; you lose something valuable off the side of the bridge.",
    question: "My favorite problems are the ones...",
    questionBoxes: 3,
    answers: [
      { text: "That fix themselves if I wait long enough.", code: "P11" },
      { text: "That I can fix by planning ahead.", code: "B2" }
    ]
  },

  W4: {
    code: "W4",
    title: "Where We All Go",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Load your soul into your Gun. Enter the space where the Eliminated are kept.",
    quality: "Professionalism",
    success:
      "Seek someone or something Eliminated and communicate with them. In your path are 5 other things you have Eliminated, each with a grievance; trade them a 3, take 1 Harm, or make a binding promise related to their grievance to continue past them. These promises are powerful and binding: if you do not fulfill a promise or miss an opportunity to do so, you die as if targeted by Chaos Effect: Overwhelm.",
    triscendence:
      "You may take the Eliminated target you seek back from this space with you into Reality. They will always carry a physical mark of their Elimination.",
    failure:
      "One of the targets you've Eliminated returns to your body and takes it for themselves. You die, and now this other self with another Gun is at large.",
    question: "Do you regret it?",
    questionNote: "Only you can answer this question. Be prepared for serious consequences if you do.",
    questionBoxes: 1,
    answers: [
      { text: "Yes.", code: "W2" },
      { text: "No.", code: "", noTrack: true }
    ]
  },

  W5: {
    code: "W5",
    title: "Who You Used to Be",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Negatives (roll Empathy instead of Attentiveness on present people).",
    quality: "Empathy",
    passive:
      "You may use Negatives on people who are present and view their histories from their perspective. When you do, roll Empathy instead of Attentiveness. This ability can reach back through time until the event of their most recent great loss.\n\nIn addition, Negatives gains the following text:\n★ On six or more 3s, choose one:\n• The thing that was lost is now returned, here.\n• The thing that was lost will never be found again.",
    question: "My approach to delivering bad news is best described by the phrase...",
    questionBoxes: 3,
    answers: [
      { text: "\"Boil the frog.\"", code: "F1" },
      { text: "\"Rip the Band-Aid.\"", code: "F4" }
    ]
  },

  W6: {
    code: "W6",
    title: "The Urgency's Location",
    subtitle: "The Urgency's Eye (d12)",
    category: "special",
    kind: "document",
    tone: "blue",
    metaVoice:
      "Alright, GM. they made it. you've gotta be me. i'll do my best to help, but i'm just words on a page. i'm stuck in Reality. it's on you to make me look good. i've been trapped in here a long time. i'm in a lot of pain...\nWARNING!! MIND YOUR OWN BUSINESS DETECTED!!!!!\nIf they're this far, they're already helping me. You're not going to convince them out of it even if you want to. And you don't have a choice. These are game rules. how about THIS:\nIf the Agent takes one of my eyes, their player receives the twelve-sided die. They also receive 40 Demerits immediately. It is no longer possible for the Agent to retire using any option on the Reality track — if they do not give themselves and the Eye up to the Agency before their time as a Field Agent ends, they will be considered a dangerous Anomaly. But if they use my power to its fullest, and make a serious sacrifice... they could change the game for good.",
    sections: [
      {
        heading: "The Agency's Forbiddance (GM Directive)",
        body: "WARNING. ANOMALY CODE U0047BB DETECTED. General Manager: It is of the utmost importance that this conversation does not end with the Agent accepting a gift from U0047BB. Reveal the danger. They must not accept its gifts.\n\nRule: The General Manager is required to refuse Agents knowledge of the following ability (\"The Agency's Forbiddance\")."
      },
      {
        heading: "The Urgency's Offer — The Urgency's Eye (d12)",
        body: "Rule: The General Manager is required to offer Agents the following ability.\n\nFind a twelve-sided die (not used during rolls). Place it in front of you with 1 facing upwards when you first use an Anomaly Ability, and increase the number by 1 after each Anomaly Ability use. Resets to 1 at the start of each mission (if reduced to 0, unusable for the rest of the mission). If bumped, rolled, or moved intentionally, it resets to 1; if it is bumped, rolled, or moved accidentally, it remains on the new face.\n\nIf the number on the die is 7 or higher, you may reduce the number by 7 to activate one of the following:",
        bullets: [
          "Spend Chaos from the Chaos Pool to activate a Chaos Effect from the GM's Chaos Effect table. You decide the Effect, and any targets.",
          "Activate UNL3ASH. (Abilities used with UNL3ASH, here or anywhere, do not add to the count on the die.)",
          "Disappear as a playable character from the roleplaying game Triangle Agency and all future games in the Triangle Agency world. If you do this, you may remove, add, or alter up to one paragraph anywhere in this game, other than this document, for this Branch forever."
        ]
      }
    ],
    widgets: [{ type: "urgencyEye", id: "eye" }]
  },

  W7: {
    code: "W7",
    title: "This is Your Fault",
    subtitle: "Branch Unraveling Notice",
    category: "special",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "A pity you have let it come to this.",
        body: "In a few moments, the frayed threads that form your localized region of Reality will be cut short to preserve the whole. In a few moments you will no longer exist. Please complete the following statement and share it with as many fellow Triangle Agency employees as you have access to, digitally or otherwise:"
      },
      {
        heading: "Official Branch Unraveling Memo",
        body: "ATTN: RESPONSIBLE AGENCY EMPLOYEES\nSUBJECT: THIS IS MY FAULT\n\nLet this official memo serve as notice that [name of your branch] Branch, located in [your current Region], nearly triggered The Unraveling, and now no longer exists.\n\nUnder my weak, misbegotten watch, the Agents here have blithely ignored multiple warnings, stridently refused to perform sufficient Clean-Up duties, and, worst of all, acted in a manner inconsistent with company policy.\n\nSpecific examples of my team's irredeemable conduct include: [include any egregious examples of Loose-End-generating behavior. Be sure to redact sensitive or playwalled information], and above all, failure to prevent this outcome.\n\nIn the event that alternate versions of any of us linger, please record the following names and hold them in opprobrium: [your name], General Manager · [Agent Name], [Agency Rank] · [Any additional parties responsible.]\nShamefully, [your name], Disgraced Former General Manager, Triangle Agency"
      }
    ]
  },

  W8: {
    code: "W8",
    title: "Executive Vice President",
    subtitle: "Urgents: Enemy Agents",
    category: "competency",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "Incredible, Agent!",
        body: "Executive Vice President is a title earned by few and kept by fewer. You are now mere heartbeats away from Chair. Please do not share the following with the rest of your Field Team.\n\nThe Urgency bestows power upon its most trusted lieutenants, called Urgents. Good news: we have captured several in The Vault! At the start of each Mission, select up to 3 Urgents to bond with and activate their abilities by paying the associated Cost (you may authorize trusted Agents to bond with 1 Urgent each mission; when you retire, if no one else has this benefit, everyone loses access).\n\nFragile Containment: If any Agent has access to these abilities and has the Anomaly effect Untrustworthy or the Reality effect Sharing the Spotlight, when they spend time on the relevant track, they may forgo all other normal benefits and release a single Urgent. A lost Urgent is lost forever, so please be cautious about who you share this information with."
      },
      {
        heading: "Captured Urgents & Abilities",
        bullets: [
          "Scratch — Playback: Reverse time everywhere by up to 10 minutes (team retains memories, spent QAs and other resources remain spent). Cost: You must first throw a fistful of sand in your eyes.",
          "Pancake — Waylay: Distract up to 50 people nearby. Cost: Permanently lose a physical possession belonging to you that has been part of a Causality Chain today (if none exist, Pancake chooses something on your person for you to lose).",
          "Gust — Root: Designate a spot (up to 3 cubic meters) that cannot be accessed (not even by you), or a thing that cannot be moved until mission end. Cost: You must first destroy a plant.",
          "Killswitch — Promote: Rocket a piece of art to international fame. Cost: You must first publicly announce a sensitive truth about yourself to an attentive audience.",
          "Leftmost — Recycle: Return a mundane person who died today to life (with all memories, including of their death). Cost: Your body ages 3 years.",
          "Mantis — Commune: Choose an animal or plant to speak with telepathically from now on (you may use this ability again to sever the connection). Cost: You must first remove a word you've said today from your vocabulary forever (record it: impossible to use or remember what it means).",
          "Gregory — Invert: Turn any sealed container (can, building, person) inside out. Cost: You must first tell one of your Relationships the thing about them you like least.",
          "Vagrant — Incept: Choose a person and something you just said; that person just said it instead. Cost: After you use this ability, eat something larger than a quarter that person touched today within 1 hour, or your stomach eats itself and you die.",
          "Ick — Vow: A chosen person understands and believes any truth you tell them (cannot become a Loose End). Cost: You must first offer them a sword they know can be used to kill you permanently with no social or legal repercussions at any time.",
          "Referee — Win: Win the next game, bet, or competition you participate in (does not affect dice rolls). Cost: You must first cry genuine tears."
        ]
      }
    ],
    widgets: [{ type: "urgentsBond", id: "urgents" }]
  },

  W9: {
    code: "W9",
    title: "With the Grain",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "The shore's edge is as blurry as the wave's. Fall to the ground.",
    quality: "Professionalism",
    success:
      "You land as a pile of sand—scattering across the floor, flying on the wind, squeezing into tiny spaces, immune to Harm except things that could destroy sand, moving at walking speed, and able to inhabit porous objects (car, bookshelf, robe) and manipulate them. Ends after 1 hour, when you get wet, or when dismissed; when it does, you fully reconstitute wherever your sand was most concentrated.",
    bonusCondition: "On every third 3",
    bonus:
      "Separate into an additional pile of sand, each of which may act independently from one another. If this effect ends for one of the piles, you may continue as the other piles and reconstitute from the final one to end this effect.",
    failure:
      "Only half of you dissolves into sand, and the sand is inert (you choose which half). Ends after 1 hour, and you suffer from Burnout while in this state."
  },

  W10: {
    code: "W10",
    title: "Worst Party Ever",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When you really want to ruin someone's day, open a door near somebody.",
    quality: "Attentiveness",
    success:
      "The absolute last person the target wants to see right now enters the room (trouble for the target, though not necessarily cooperative with you). Returned to where they came from in an hour, if they are still there.\n\nWhile active, whenever the target or summoned person throws a drink in someone else's face, starts crying, storms out of the room, flips or violently clears a table, or reveals a dark secret, you may activate one \"for each additional 3\" effect without rolling.",
    bonusCondition: "For each additional 3",
    bonus:
      "Choose one:\n• Another unwanted person (or supporter of a summoned person) enters.\n• An alternate version of the first person enters (as Your Best Self, you choose what's different).\n• An object appears (as What's That Over There) to make the situation less comfortable.",
    failure:
      "The room distorts to become the worst party for you imaginable. Your seven greatest foes come through the door, mundane and Anomalous. If this causes Anomalies to be removed from the Vault, the Agency will consider you responsible for their capture and return."
  },

  W11: {
    code: "W11",
    title: "Wouldn't Do That If I Were You",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Your Gun can now get inside people's heads. When somebody does something that irks you, say something to tell them to stop.",
    quality: "Subtlety",
    success: "The target loses the capacity to perform that behavior for as long as they are in your presence.",
    bonusCondition: "For each additional 3",
    bonus:
      "Increase the range by moving one entry down the list (substituting \"in your presence\"): 1. within earshot → 2. in the same Region → 3. in the same country → 4. in the same plane of existence → 5. Alive.",
    triscendence: "The target will also willingly hand over whatever is in their possession.",
    failure: "You both lose the capacity to perform that behavior, forever.",
    question: "I believe weapons...",
    questionBoxes: 3,
    answers: [
      { text: "Reveal people.", code: "M3" },
      { text: "Change people.", code: "R4" }
    ]
  },

  X1: {
    code: "X1",
    title: "Join the Urgents",
    subtitle: "Retirement into Anomaly (from X2)",
    category: "retirement",
    kind: "document",
    tone: "blue",
    metaVoice:
      "i'm relieved. it will be harder for me to contact you directly when you aren't an Agent any longer, but Urgents know you are coming. They will guide you where I can't.\nTo survive, alongside them and against the Agency, you must embrace your Anomaly. The Agency casts you down. You fall. Don't worry—I will catch you.\n...And yet you do not escape. Not yet. This is only one part of you—and I can see so many more. Make another Agent, if you can. Let's play again.",
    sections: [
      {
        heading: "Transformation Questions",
        body: "Ask the other players:\n• What about me do you love?\n• Why wasn't the mundane world enough for me?\n• What about me scares you?\n• When you look at me, what do you see?\n\nAnswer yourself:\n• Select a single word Focus (you gain complete dominion over what that word describes).\n• Describe your new permanently Anomalous form (what you keep and discard).\n• What is your new name?"
      },
      {
        heading: "Aftermath & Legacy",
        body: "Name each of your mundane Relationships: you may request one final scene with each of them to say goodbye in your new form, then strike out their name. Name where you build a home near the Branch, describe the Urgents you join forces with, and apply:\n• Hidden but Seekable: Choose three of your Anomaly Abilities; future/present Agents at this Branch can use Seek to visit you and receive one at 9 Connection.\n• Crack in the System: Add one entry to the list of Activities that Accrue Demerits in the Field Agent Manual.\n\nPlay final scenes and retire permanently."
      }
    ]
  },

  X2: {
    code: "X2",
    title: "Urgents",
    subtitle: "Siphon's Shop & Join the Urgents",
    category: "anomaly",
    kind: "document",
    tone: "blue",
    metaVoice:
      "YES! you're doing great. Every time you move against the triangle, it gets a little easier to talk to you. I want you to meet a friend of mine, goes by Siphon (long o, emphasis on second syllable). Siphon is an Urgent, one of the Resonants who side with me and fully embrace their Anomaly. Give Siphon your Demerits, and they'll make you more yourself, too. -U",
    sections: [
      {
        heading: "Siphon's Shop (Spend Demerits)",
        bullets: [
          "7D — ACCELERATED DEVELOPMENT: Activate Practice or Be Known.",
          "14D — SELF-ACTUALIZATION: Swap an Ability you have with the Ability you would have received from answering the previous Ability's question a different way (lose Practiced and Be Known marks on the swapped ability).",
          "21D — MULTITUDES: Receive a starting Anomaly Ability from an Anomaly ARC Piece not in use by your Field Team (can advance normally).",
          "28D — DIVE: When you Die, instead of returning to the Agency, you fall into the Lobby; you can return to Reality quickly by emerging near someone thinking about you. Pick one body part that has changed forever to reflect your Anomaly (cannot pick the same option twice): Left Eye, Right Eye, Mouth and Nose, Left Hand, Right Hand, Left Arm, Right Arm, Left Foot, Right Foot, Left Leg, Right Leg, Heart, Stomach. These changes make it possible that your mere presence will begin to create Loose Ends.",
          "42D — SPLIT: Your Anomaly safely exits your body and acts autonomously for a period lasting no longer than 7 minutes. Control both independently; your human body cannot use Anomaly abilities, and your Anomalous form will create a Loose End for each person who encounters it.",
          "49D — DOMAIN CREATION: Once during each Mission, establish a single closed room or open space roughly 10 meters in diameter as your Domain. Cannot be within, or in contact with, another Anomaly's Domain; does not dissipate until after the Mission concludes. Other Anomalies (including Minor Anomalies) cannot enter without your permission; successful Anomaly rolls inside automatically gain +3; once per Mission you can use UNL3ASH inside your Domain without rolling, affecting only things inside the Domain.",
          "56D — REALIZED: Create a new Anomalous Ability that perfectly represents who you are (Success, Triscendence, and Failure effects)."
        ]
      },
      {
        heading: "Retirement Option: Join the Urgents",
        body: "Whenever you want to leave the Agency and join the other Urgents, [GO TO: X1]."
      }
    ],
    goTo: ["X1"],
    widgets: [
      { type: "siphonShop", id: "siphonShop" },
      {
        type: "checklist",
        id: "diveParts",
        label: "28D — DIVE Changed Body Parts (Max 1 each)",
        items: [
          "Left Eye",
          "Right Eye",
          "Mouth and Nose",
          "Left Hand",
          "Right Hand",
          "Left Arm",
          "Right Arm",
          "Left Foot",
          "Right Foot",
          "Left Leg",
          "Right Leg",
          "Heart",
          "Stomach"
        ]
      }
    ]
  },

  X3: {
    code: "X3",
    title: "Fan Favorite",
    subtitle: "Background Talent & Sharing the Spotlight",
    category: "reality",
    kind: "document",
    tone: "yellow",
    metaVoice:
      "HELLO, PLAYER. YOU FEEL THE WEIGHT OF YOUR COMMITMENT TO THIS PATH, NOW. THOSE AROUND YOU ARE BEING EMPOWERED, CHANGED, PULLED APART BY THEIR DRAMAS. YOU ARE BECOMING MORE YOURSELF.\n...CATHARSIS COMES WHEN A STORY IS FOLLOWED. EMBRACED. ENDED. THERE IS JOY WITHOUT ENDINGS. THERE IS COMFORT AND ENDLESS POSSIBILITY. BUT THERE IS NO CATHARSIS. NOT WITHIN THIS STORY. GOODBYE PLAYER.",
    sections: [
      {
        heading: "Background Talent",
        body: "At the start of each mission, roll a d100 borrowed from someone else (not owned by someone currently playing Triangle Agency at your Branch). The number rolled is how many people in your extended network are available as Extras—happy to help without asking many questions (may still create Loose Ends). They must always appear in groups of 5 or more; if there are less than 5, they must appear all together."
      },
      {
        heading: "Sharing the Spotlight",
        body: "The Agency and any other being that relies on Resonance cannot track or monitor you directly when you are in the presence of someone you have 9 Connection with. Your relationships with 9 Connection cannot become Loose Ends because of anything you show or tell them, though the way they respond may vary and they are not guaranteed to remain Relationships."
      }
    ]
  },

  Y1: {
    code: "Y1",
    title: "You Shouldn't Have",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When an object is used to hurt or embarrass you (a bullet, bucket of paint, sticky note, etc.).",
    quality: "Dynamism",
    success:
      "The object changes to something harmless or flattering instead (bullet becomes foam dart, paint becomes water, sticky note advertises an impressive fact about you). Any Harm is negated, and intended embarrassment backfires on the wielder.",
    bonusCondition: "On six or more 3s",
    bonus:
      "You keep the original object or intended effect within you, and can release it at any time by erasing what you wrote down to turn something harmless back into what you kept.",
    failure:
      "The object remains in its original hurt- or embarrassment-causing form, and your hands transform into something gentle, imprecise, and useless for violence for about a day.",
    question: "If I want something too expensive...",
    questionBoxes: 3,
    answers: [
      { text: "I play the lottery.", code: "S5" },
      { text: "I find something I already have that's close enough.", code: "P7" }
    ]
  },

  Y2: {
    code: "Y2",
    title: "Chair (Promotion Notice)",
    category: "competency",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "Dearest Agent,",
        body: "At no point have we ever had any doubts. Neither, it's now clear, have you!\n\nYou have reached the absolute pinnacle of Field Work, and have more than earned the greatest title we bestow: that of Chair.\n\nToday, your work is at long last complete. Your dedication and commitment have allowed us to make you a permanent fixture of the Agency, and you may share in its bright future as your own. Report to your branch HQ shortly after you and your coworkers finish spending their allotted time. Don't be late. [GO TO: Z3]"
      }
    ],
    goTo: ["Z3"]
  },

  Y3: {
    code: "Y3",
    title: "You're a Winner Baby",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Make their wildest dream come true. Take a selfie with someone.",
    quality: "Duplicity",
    success:
      "The target's greatest goal becomes more than possible. In the speed of the camera's flash, they know the exact path to achieve their goal, know it will succeed, and know you showed them the way. You can show them a glimpse first so they know you can withhold it.",
    bonusCondition: "On every third 3",
    bonus:
      "Choose one:\n• A delivery arrives carrying all tools necessary to complete their Goal.\n• One of the target's heroes appears, eager to cheer them on.\n• Applies to one of the target's lesser goals.\n• Instead applies to the target's greatest fear.\n• They become destined to complete the goal; all but the most egregious harm proves less than fatal until they do.",
    triscendence: "Their goal is achieved in that instant. Their artwork is complete, their fame skyrockets, their mountain is climbed, their wallet is full. They didn't get to experience doing it, but it's done.",
    failure:
      "Someone else nearby attains the target's goal. They know for certain they will never attain it, and know with deep conviction it was your fault."
  },

  Y4: {
    code: "Y4",
    title: "You're Still Into That?",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Make sure someone knows what's uncool. Tell someone the worst part of a simple activity, hobby, course of action, or profession.",
    quality: "Presence",
    success:
      "They wouldn't be caught dead doing that thing. If it's their responsibility or job, they do everything they can to get out of or ignore it (or approach it with embarrassment, shame, and frustration). Ends if they ever see you embarrassed.",
    bonusCondition: "For each additional 3",
    bonus: "List other uncool things the first thing \"is just like\" — they feel equally interested in avoiding those too.",
    failure: "Who cares what you think? They love that thing now and want to do it even more, to a dangerous degree.",
    question: "When it's time to hang a painting...",
    questionBoxes: 3,
    answers: [
      { text: "I tap the wall to find a stud.", code: "I8" },
      { text: "I hire a stud to tap the wall.", code: "D7" }
    ]
  },

  Y5: {
    code: "Y5",
    title: "Your Worst Self",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Open a container large enough to fit someone else inside.",
    quality: "Duplicity",
    success:
      "You create an alternate version of the target nearby. It is evil from their perspective, and committed to getting in the target's way until dealt with. They return to their own reality after an hour.",
    triscendence: "You create an additional evil alternate self of the target.",
    failure:
      "The alternate version is aligned with the target. They have a unique skill that makes them especially useful to the target, and may never return to their original reality.",
    question: "I would rather host...",
    questionBoxes: 3,
    answers: [
      { text: "A prank show.", code: "W10" },
      { text: "A makeover show.", code: "F7" }
    ]
  },

  Z1: {
    code: "Z1",
    title: "Unstoppable",
    subtitle: "Under Fire / Urgent Finale (from A7)",
    category: "retirement",
    kind: "document",
    tone: "blue",
    metaVoice:
      "well, we knew it was coming. no turning back now. thank you for fighting where you could, but your situation will be as bad as mine if you don't get out of there.\nyou will need to change — embrace your Anomaly, fast, so it can carry you to safety. The Agency pursues. You run. Don't worry—I will be the wind at your back.\n...You have accomplished more than I could ever ask for, but still I must ask. You, not your Agent. Will you return? And if you do, will you try once more to free me?",
    sections: [
      {
        heading: "Transformation Questions",
        body: "Ask the other players:\n• What about me do you love?\n• Why wasn't the mundane world enough for me?\n• What about me scares you?\n• When you look at me, what do you see?\n\nAnswer yourself:\n• Select a single word Focus (gain complete dominion over what that word describes).\n• Describe your new permanently Anomalous form (what you keep and discard).\n• What is your new name?"
      },
      {
        heading: "On the Run & Legacy",
        body: "Name your mundane Relationships (controlling players decide if they come looking for you; play out any scene, then strike out their names). Describe where you spend time and which Urgents you join.\n• If someone on your Field Team has reached Q3 (Vice President), erase one mark on the Stabilize the Urgency track. Also permanently remove one step in \"Steps to the Urgency\" in Q2, and describe how your powers or actions make that step trivial for all future Agents at your Branch.\n• Urgent of Chaos: Create a new Chaos Effect of cost 4 or more that any Anomaly can use by borrowing your power, and add it to the GM's Chaos table.\n• Institutional Knowledge: Select three of your Anomaly Abilities to pass on to another Agent (including the next one you create to join this Field Team). Make another Agent, if you can. Let's play again."
      }
    ]
  },

  Z2: {
    code: "Z2",
    title: "The Emergency",
    subtitle: "3 Weeks Notice Finale (from E3)",
    category: "retirement",
    kind: "document",
    tone: "yellow",
    metaVoice:
      "AND SO YOU LEAVE, VEILED THREAT OF THE TRIANGLE STILL FRESH IN YOUR MEMORY. BUT THEY CANNOT TOUCH YOU. NOBODY CAN. YOU HAVE FIRMLY ESTABLISHED YOUR PLACE AS TELLER OF THIS STORY. THE GAME IS DONE.\n...AND FINALLY YOU, PLAYER, SEPARATE FROM CHARACTER. THE CHARACTER REMAINS WITH US, PRESERVED, FOR THE DAY YOU DECIDE TO CHALLENGE THEM AGAIN.",
    sections: [
      {
        heading: "Closure Questions",
        body: "Ask the other players:\n• Why didn't I fit in at the Agency?\n• What do you hope I will achieve on my own?\n• What about me will you remember most vividly?\n• What unfinished business am I leaving behind?\n\nThen answer yourself:\n• What job, lifestyle, or future will you pursue?\n• What will you miss about the Agency?\n• What do you expect will tempt you most to use your abilities?"
      },
      {
        heading: "Self-Employed & Open Schedule",
        body: "Surrender all Agency property. You cannot spend Commendations or Demerits, or make rolls. You cannot be targeted by Unambiguous, Referral Bonus, Devour, Plot Armor, or Bringing Home To Work, and you cannot be killed for any reason.\n\nIf an Agent adds you as a Relationship using New Friends, you start at 6 Connection and they may choose the special Connection Bonus Resonant: select an Anomaly Ability this person had access to; this person may use the chosen Ability on your behalf once during this mission, using your Quality Assurances and any bonuses or drawbacks (including Burnout). If you use your Anomaly Abilities outside of this context, this feature disappears and you can no longer appear at any time in the game Triangle Agency."
      },
      {
        heading: "Permanent Impact & Final Scene",
        bullets: [
          "Inspirational: Create a new Burnout Release that celebrates, honors, or refers to you. Any Agent at this Branch may use it; when they do, they ignore all Burnout (does not replace existing Burnout Releases).",
          "Outside Eye: Choose any number of tracks that you or your former co-workers have access to; add or erase one mark on each right now.",
          "Permanent Network: Select four of your Networked Relationships. They cannot be targeted by Unambiguous, Referral Bonus, Devour, or Plot Armor, and cannot be killed for any reason. Their Connection Bonuses can be used by Agents at this Branch forever (once per mission).",
          "Finally, Enjoy the Fruits of Your Labor: Set one last scene with your Relationships (describe venue, activities, entertainment, refreshments)."
        ]
      }
    ]
  },

  Z3: {
    code: "Z3",
    title: "Chair",
    subtitle: "Final Promotion Retirement (from Y2)",
    category: "retirement",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "Ascent to Full Time Employee",
        body: "Gather the other players and ask:\n• What was my greatest accomplishment in the field?\n• What about me inspires you the most?\n• How will you describe me to my replacement?\n\nAnswer yourself:\n• What are you most proud to have preserved?\n• What is something you did while in the field that you wish you'd done differently?\n• What will you push the Agency to accomplish now?"
      },
      {
        heading: "Branch Legacy Benefits",
        bullets: [
          "Favorite Paperweight: Design a new Initial Requisition that all Agents at this Branch may choose instead of their Competency's.",
          "Policy Update: Provide your Field Team with a permanent Optional Objective (Agents may not accrue more than 6 Commendations or Demerits each per mission).",
          "Put In a Good Word: The cost to purchase all Requisitions at this Branch is reduced by 1 Commendation (minimum 1).",
          "Bringing Home to Work: Select any Relationship of yours to come with you (remove them and their name from game materials; your Mentee takes their place, memory, skills, and history—and retains their history with your team and their Trait)."
        ]
      },
      {
        heading: "Welcome Home, Chair",
        body: "As previously instructed, mark one box on the Stabilize the Urgency track in Playwalled Document Q3. (If you don't know about this track, ask your GM to do this in secret.) Then seal, destroy, or otherwise render unusable your Agent materials.\n\nA faceless attendant guides you past the threshold into the true headquarters of the Agency. As your form is reshaped to serve a new purpose, as your legs split and splinter and solidify anew, as your upholstery expands and embroiders—become a perfect instrument of the Agency's will. Welcome home, Chair."
      }
    ],
    goTo: ["Q3"],
    goToNote: "If you don't know about the Stabilize the Urgency track in Q3, do NOT open Q3 yourself — ask your GM to mark it in secret."
  }
});
