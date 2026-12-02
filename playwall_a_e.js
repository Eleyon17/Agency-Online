/* ============================================================================
   TRIANGLE AGENCY — PLAYWALLED DOCUMENTS (A1 – E3)
   ============================================================================ */

window.TA_PLAYWALL = window.TA_PLAYWALL || {};

Object.assign(window.TA_PLAYWALL, {
  A1: {
    code: "A1",
    title: "Mission Report",
    category: "special",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "Anomaly Status",
        bullets: [
          "Neutralized: No effect on performance metrics.",
          "Captured: +3 Commendations per Agent.",
          "Escaped: +3 Demerits per Agent.",
          "Other: ______"
        ]
      },
      {
        heading: "Anomaly Analysis & Loose Ends",
        body: "Record the Anomaly's Alias, Behavior, Focus, and Domain, along with any Loose Ends (Name, Number, Notes) remaining after the Mission."
      },
      {
        heading: "Superlatives & Optional Objectives",
        body: "Record Final Grade (GM use only), Chaos Pool, MVP, Probation, Participation, and any completed Optional Objectives (Objective, Reward, By Agent).",
        bullets: [
          "A completed Mission Report earns 3 Commendations for each member of the team.",
          "A thorough Mission Report earns 6 Commendations for each member of the team."
        ]
      }
    ],
    widgets: [{ type: "missionReport", id: "a1Report" }]
  },

  A2: {
    code: "A2",
    title: "Ripple Gun Ultima",
    subtitle: "A relic of incredible power.",
    category: "trap",
    kind: "document",
    tone: "dark",
    sections: [
      {
        heading: "Unauthorized Document",
        body: "Combining the reality stabilization properties of the Ripple Gun and the earth-shattering potency of the Ultima Blade, the Ripple Gun Ultima is a fictional creation devised for the purpose of winnowing out weak-willed Agents such as yourself. Its Zenkadia Summon feature, which empowers Agents to dispatch enemies both anomalous and mundane with the aid of a host of angelic champions, is similarly fictitious; and its use is affiliated with exactly the sort of weak impulse control that will undermine your Field Team's productivity.\n\nPlease inform your GM that you have received one Demerit for reading unauthorized pages, and upgrade your Standing accordingly.\n\nThe following table detailing fictional powers unlocked by the nonexistent Ripple Gun: Ultima, is provided to further tempt wayward Agents who may be drawn to such things:"
      },
      {
        heading: "Fictional Skills (Do Not Use)",
        bullets: [
          "MAGICA (1 QA): Produce a gleaming ball of Anomalous energy that can be thrown at any Target to deal 1 Harm.",
          "RANDANTE (3 QAs): Call a lightning bolt down on every member of the opposing team for 3 Electric damage each.",
          "STRETTO (3 QAs): Freeze a Target in place. Choose another Agent: they may recharge up to three Quality Assurances in Presence, Professionalism, or Dexterity.",
          "BLIGHTED BLADE SPIN (6 QAs): For each Target you can perceive, apply FATE LOCK.",
          "ULTIMA ELIMINATUS (10 QAs): Rend a Target from Reality entirely. Enter FINAL RETRIBUTION. Draw 7 cards from any combination of other players' decks."
        ]
      }
    ]
  },

  A3: {
    code: "A3",
    title: "Associate",
    subtitle: "Vault Request",
    category: "competency",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "Congratulations, Agent!",
        body: "Your commitment to the Agency's mission has not gone unnoticed by the team, and we are pleased to announce your first promotion! The Agency has high expectations for your continued success.\n\nYou may be wondering what we do with the Anomalies you've successfully captured. It's simple: we study them! Our Architects create comfortable homes for them in the Vault and use their abilities to create Products we sell to fund our mission.\n\nThis brings us to your first Benefit."
      },
      {
        heading: "Vault Request",
        body: "If a mission concludes with an Anomaly's capture, you can create Requisitions from its abilities. When you spend time on your Competency, in addition to any other effects, you may choose a previously-captured Anomaly and make a Vault Request.\n\nEvery Agent, including the GM, can discuss what effect they believe a Requisition made from the captured Anomaly would do. After they've settled on an effect everyone finds reasonable, the GM assigns the Requisition a Commendation value. Only Agents with access to Vault Request can purchase these Requisitions once they are available. Only one Requisition can be created for each captured Anomaly, but it can be purchased any number of times.\n\nUse these Requisitions to make your future missions ever more efficient and successful."
      }
    ],
    requisitionPresets: [
      {
        name: "Vault Request",
        code: "A3 (Benefit)",
        effect:
          "When you spend time on Competency, choose a previously-captured Anomaly to create a custom Requisition from its abilities (priced by GM in Commendations). Purchase any number of times once created."
      }
    ]
  },

  A4: {
    code: "A4",
    title: "A Thread (1/?)",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Fate unspools at your whim. Tie a target's thread around your finger.",
    quality: "Professionalism",
    success:
      "You carry their thread with you and can loop it around a place, person, or object, ensuring the target makes a connection with that thing in the near future. (The targets do not have to be human, or even alive.) These threads are visible only to you and can pass through anything on their way to the destination you set.",
    bonusCondition: "For each additional 3",
    bonus:
      "You can loop their thread around an additional thing, forming a timeline of events for their upcoming activities. Any choices they make leading them to connect to these targets will feel, to them, like natural choices they are making.",
    triscendence:
      "Choose one:\n• Knot: You can attach their thread to something that will become important for the rest of their lives. They will be unable to extricate their fate from the fate of what you have tied this knot to.\n• Scissors: You can cut an existing thread they have with something else — a plan, a future, a possibility. Pick something to remove from their future they will never interact with.",
    failure:
      "The target has an inexorable fate leading to a pre-ordained conclusion. You learn of a troubling future event they will participate in that you are powerless to stop. You're welcome to try, but you will fail."
  },

  A5: {
    code: "A5",
    title: "A to B",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "You can see the shortest distance between one idea and another. State the desired thought you want a target to have (\"I like this person,\" \"I should take a break,\" \"Tomorrow isn't coming\").",
    quality: "Empathy",
    success:
      "You know how they'll arrive at that thought. The player portraying your target will tell you what steps need to be taken to get them there.",
    bonusCondition: "On every third 3",
    bonus: "You can name an additional thought and receive a path to that thought as well.",
    triscendence:
      "There's only one step to get them to any thought, and you can decide what it is.",
    failure:
      "The target's mind becomes condensed, sharpened, and begins making connections it never could before. Their suspicions, especially about you, find evidence easily. You've created a genius, and they're smart enough to know you did. This person is 10 Loose Ends on their own, and are already way ahead of you.",
    question: "I wish people would...",
    questionBoxes: 3,
    answers: [
      { text: "Just do what I say.", code: "H1" },
      { text: "Try to understand me.", code: "S4" }
    ]
  },

  A6: {
    code: "A6",
    title: "Achilles' Heel",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — you have become impervious to all forms of Harm except for one thing.",
    quality: "",
    passive:
      "Every player in the game, Agent and GM alike, secretly writes one of the following options down on a piece of paper (or any other option, approved by your GM):\n• Sunlight\n• Water\n• Iron\n• Paper\n• A notable phrase from a popular piece of fiction [write the phrase]\n• Prolonged eye contact\n• Being intentionally ignored\n\nSelect one of the papers randomly. The selected option is your Heel, and it is now deadly to you.\n\nAny interaction with your Heel immediately deals 3 Harm. It cannot be redistributed with Universal Recipient or defended against in any way except the use of QAs.\n\nIf you use Sympathetic Pain on your Heel, when you inflict the effect on another target, they experience the effect normally (in most cases, it is at worst uncomfortable) and not its unique effect on you.\n\nOnce between each mission you may repeat this process to select a new Heel."
  },

  A7: {
    code: "A7",
    title: "Unemployed",
    category: "special",
    kind: "document",
    tone: "red",
    metaVoice: "They're lying. RUN.",
    sections: [
      {
        heading: "Dear Agent,",
        body: "It is with a heavy heart that we must announce your employment is terminated immediately. Following the completed effects of all time spent in this phase, you are to report to the Vault for a debriefing interview before you are returned to the world to pursue the life of dangerous power you so clearly desire.\n\nPlease clear your desk, collect all belongings, and call someone should you need transportation back home. The debriefing interview won't take more than a few minutes. We're sorry this position wasn't a good fit for you, and wish you the best in your future endeavors.\n\nBest,"
      }
    ],
    goTo: ["Z1"]
  },

  A8: {
    code: "A8",
    title: "All The Difference",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When presented with two paths, take both.",
    quality: "Duplicity",
    success:
      "You experience reality down both paths simultaneously. The GM and other Agents will describe their next responses to both options up to one minute in the future, or until after one other roll is made and resolved, whichever comes first. Then, you will select which path you actually choose. Any Chaos generated while following either path remains after a path is chosen.",
    bonusCondition: "For each additional 3",
    bonus:
      "You can harness this effect again in quick succession, such as in multiple moments of a single fight, turns of the same maze, or parts of the same conversation. When you move on from your current task, this effect ends.",
    failure:
      "You take the most dangerous of all possible options—which may not even be one you realized was available—chosen by the GM. Everyone must deal with the consequences."
  },

  A9: {
    code: "A9",
    title: "All-in-One",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "If you would like to add additional complex tools or functions to the All-in-One.",
    quality: "Initiative",
    passive:
      "Select a favorite object to imbue with ultimate convenience. The object retains its original appearance (pen, crowbar, lightbulb) but it becomes the All-in-One, an object capable of anything.\n\nAny time you attempt to use it to solve a problem solvable by any mundane tool, gadget, or device, it works. Typically, the All-in-One performs one simple mundane function at a time.\n\nWhen you first create it, the All-in-One can also function as the following:\n• Shelter from the Elements\n• Vehicle for two (speed of a horse)\n• Textile factory (prints any mundane textile, one meter per minute)\n• Meditation Guide\n• Art & Artifact Appraiser",
    success:
      "You add something to the list. The All-in-One can perform the desired function forever. Remember: it always looks like the original object, and can create Loose Ends if seen performing outlandish functions.",
    triscendence:
      "You may add any Requisition you know about to the list as well, excluding Initial Requisitions. After being used once, the Requisition is removed from the list.",
    failure: "The All-In-One can never accomplish the function you were attempting to add.",
    note: "The universe may resist the All-in-One. GMs can activate the \"On a failure\" result, even if the roll was a success, by spending 10 Chaos. (This can send available Chaos into the negatives.)"
  },

  A10: {
    code: "A10",
    title: "Alternate Perspectives",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Forced Perspective.",
    quality: "",
    passive:
      "When using Forced Perspective, you can freely change an affected object to a new size reflecting the perspective of any current observer. In addition, you can freely decide whether it interacts with the world using its new or original weight/density, and change this back and forth on a whim. Expanded objects can be swung easily, and shrunken objects can gain speed and power after being thrown."
  },

  A11: {
    code: "A11",
    title: "As the Kids Say",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "You always fit in. Say any phrase to a target.",
    quality: "Duplicity",
    success:
      "The phrase becomes an accepted in-group idiom for one of the target's demographics of your choice (Teen, Cellist, weeaboo, etc.). Share its meaning, and common ways it is used, with your GM and fellow Agents. People from that demographic will now use it when appropriate, and if you've said it any time the past day you will be retroactively understood to have been using this meaning. Your use of this phrase marks you to them as someone \"in the know.\"",
    triscendence:
      "The target recognizes you as a popular tastemaker in their demographic and listens closely to your every word. Anything you say might become a new phrase.",
    failure:
      "Anyone who utters the chosen phrase will vividly think of you, and they won't know why. Add Loose Ends commensurate with how common the phrase is.",
    question: "I think the best way to win people over is to...",
    questionBoxes: 3,
    answers: [
      { text: "Be myself, no matter what.", code: "O2" },
      { text: "Match their vibe.", code: "M7" }
    ]
  },

  A12: {
    code: "A12",
    title: "Ask Questions Later",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Eliminate.",
    quality: "",
    passive:
      "For up to an hour after you've killed or Eliminated someone, you can talk to them directly as if they are present.\n\nIn addition, add the following text to Eliminate:\n⚡ On Triscendence, you may replace someone or something you just Eliminated with a previous target of Eliminate, returning them to life or existence.",
    question: "Which would I rather participate in?",
    questionBoxes: 3,
    answers: [
      { text: "A wild party.", code: "S17" },
      { text: "An intimate conversation.", code: "B8" }
    ]
  },

  B1: {
    code: "B1",
    title: "Bad Optics",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Forced Perspective (roll Dynamism instead of Attentiveness when used this way).",
    quality: "Dynamism",
    passive:
      "You may now use Forced Perspective directly on living targets. You may also use Forced Perspective to strike or manipulate living targets without moving them as if they are the size you perceive them. (Meaning a single punch will land on a faraway target as if dealt by a giant.)\n\nWhen used this way, roll Dynamism instead of Attentiveness and add the following text:",
    bonusCondition: "For each additional 3",
    bonus: "You may target an additional person with an attack of this type.",
    failure:
      "Until the next day, you shrink or grow to the size that matches the target's perspective of you at the time of your attack."
  },

  B2: {
    code: "B2",
    title: "Been There, Done That",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Smooth over the problems of today with a little extra work later. Place a Time Beacon (3 per mission).",
    quality: "",
    passive:
      "You begin each mission with 3 Time Beacons, and may place them at any time while in the field. Placing a Time Beacon allows you to mark a spot for your future self to return and interfere. After the mission, you'll return to these spots to help out — which means whenever you place one, the future version of you appears shortly afterwards to change something in a simple way that doesn't cause a serious paradox.\n\nChoose one of the following effects each time you activate a Time Beacon:\n• An object that would take time to find is found immediately.\n• An object that would be useful for an adversary to have has conveniently disappeared the moment they attempt to produce it.\n• A distraction occurs just out of sight.\n• One of your Anomaly Abilities is activated somewhere nearby without you having to do it. (This still requires rolls, costs QAs, and creates Chaos as normal.) In the event of a failure or other consequences, your future self will have to deal with it.\n• An instance of Harm is taken by your future self, instead of somebody present (Added back at the end of the mission. May cause Death.)\n• Someone was prepared for your arrival with information, intimidation, or charm.\n• Somebody or something that intended to surprise you is, instead, themselves surprised.\n\nYou cannot place a Time Beacon if you are dead or otherwise incapacitated.\nIf you are unable to return to a placed Time Beacon for some reason, the resulting paradox causes severe damage to Reality: immediately add 11 Loose Ends to your Branch's total.",
    widgets: [{ type: "counter", id: "beacons", label: "Time Beacons Remaining This Mission", min: 0, max: 3, initial: 3, resetLabel: "New Mission (3)" }]
  },

  B3: {
    code: "B3",
    title: "Beg",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Ask someone politely for any kind of help and have them deny it.",
    quality: "Subtlety",
    passive:
      "Haven't they read the stories?\nIf you ask someone politely for any kind of help and they deny it, you may activate the \"On a success\" effect of Borrow and the \"On six or more 3s\" effect of Steal, all without rolling.\n\nIf you want additional 3s to activate other effects from Borrow, roll Subtlety and spend any 3s generated by the roll. This roll cannot fail, but it does create Chaos as normal."
  },

  B4: {
    code: "B4",
    title: "Big Hand",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "You create and can now wield a powerful artifact: Big Hand (a long, elegant, sword-like weapon that deals no Harm). When you wield Big Hand alone, target an opponent or tap against any clock and roll Dynamism.",
    quality: "Dynamism",
    success:
      "The target is hit with Big Hand. They experience the last thing that Harmed them again, receiving an equal amount of Harm.",
    bonusCondition: "For each additional 3",
    bonus:
      "You may choose one of the following:\n• Time advances by one minute.\n• Time rewinds by one minute.\n• The target hears a distracting \"tick tock\" sound in their mind that prevents them from focusing on any complex plan, math, or speech for the next minute.\n• A nearby timer advances to its end, the task it was applied to complete. (the toast pops out, a parking meter hits its limit, etc.)",
    triscendence:
      "You can experience the next 60 seconds in any order. You may bring any objects or people you can hold with you as you travel between seconds in this way.",
    failure: "The next thing that Harms you does so twice, for double the Harm."
  },

  B5: {
    code: "B5",
    title: "Binding Vow",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — whenever you accept a promise from someone else or make a promise yourself.",
    quality: "",
    passive:
      "In your presence, words carry a great weight. From now on, whenever you accept a promise from someone else or make a promise yourself, you can choose to make it a Binding Vow. Breaking a promise, or failing to fulfill it before it becomes impossible, will cause the person who made it to die immediately in a way that appears mundane.\n\nIf all parties agree, the consequences of breaking the vow may include things other than immediate death (such as binding compulsions or great deals of debt). Any substitute consequences must be agreed upon before the promise becomes a Binding Vow.\n\nEven for the most skeptical, an approaching Binding Vow carries a deep feeling of weight and truth. Anyone who makes one will understand that what they said carries stakes."
  },

  B6: {
    code: "B6",
    title: "Black Mirror",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Master the digital pathways. Push into a device's screen or display.",
    quality: "Subtlety",
    success:
      "You enter the device. While inside, you become a being of electricity and data; you may hide within the device, and you may see out of any screen or camera attached to it as if it were a window. In addition, you may emerge from the screen or display of any device directly connected to the original device (by cable, wireless pairing, etc.).",
    bonusCondition: "For each additional 3",
    bonus:
      "Choose one:\n• You may bring someone with you.\n• You may search the files, storage, or circuitry of the device you entered.",
    failure:
      "Only your consciousness goes. You are lost in the technology's many connections and considered dead. This activates your Life Insurance Policy, but your newly data-based self might take on a life of its own."
  },

  B7: {
    code: "B7",
    title: "Bogeyman",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Miss Me?",
    quality: "Attentiveness",
    passive:
      "You linger forever in the minds of those you've haunted. You can now use Miss Me? targeting anyone or anything you've previously targeted with one of your Absence abilities, regardless of where either of you are before you roll. If you do, roll Attentiveness instead of Persistence.\n\nIf you fail a roll while using this ability, the target becomes immune to your Absence powers forever — and to your perception. They will always be a gap in your senses. You will never know they're coming.\n\nIn addition, add the following text to Miss Me?:\n⚡ On Triscendence, you never have to roll to use Miss Me? on this target again, with any number of 3s."
  },

  B8: {
    code: "B8",
    title: "Bounty",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive — applies to all your Anomaly Abilities.",
    quality: "",
    passive:
      "If you know the name a target uses to think of themselves, you can use your Anomaly Abilities on them from anywhere."
  },

  B9: {
    code: "B9",
    title: "Bug",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Accept a promise from someone.",
    quality: "Subtlety",
    success:
      "You place a Bug: until the target has fulfilled the promise they made to you (or until they are no longer able to complete it) they are a perfect microphone. At any time, you can tune into their frequency to hear anything they're saying or that is being said to them. You can have up to 3 instances of this effect active at a time.",
    bonusCondition: "On every third 3",
    bonus:
      "The Bug can be passed once. When the target speaks to someone, you can choose to move the Bug to them. This effect still ends when the initial target fulfills their promise or is no longer able to complete it.",
    failure:
      "You are Bugged by the target. They will hear your voice and those speaking to you in a way they cannot control for at least a day. At least one Loose End.",
    question: "I convince others to do what I want with...",
    questionBoxes: 3,
    answers: [
      { text: "Dramatic ultimatums.", code: "B5" },
      { text: "Subtle hints.", code: "P9" }
    ]
  },

  B10: {
    code: "B10",
    title: "But I Didn't Shoot...",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade for targets under the effects of the consequences listed in Deputize (D6).",
    quality: "",
    passive:
      "Targets under the effects of the consequences listed in Deputize...\n• Will never lose those effects unless you dismiss them.\n• Are immune to Harm. All Harm they would take is dealt to you instead, wherever you are.\n• Can signal you at any time by sharing one of their senses directly (allowing you to see with their eyes or hear with their ears, for example.) While experiencing a shared sense with a target, you may use Gun abilities as if you were in that target's location."
  },

  B11: {
    code: "B11",
    title: "But It's My Birthday!",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When a mundane target is upset, angry, or hostile toward you, tell them \"It's my birthday!\"",
    quality: "Empathy",
    success:
      "The target instantly relaxes and develops a neutral or mildly positive opinion toward you, regardless of their previous opinion. They don't view you as a threat, or as a source of any kind of trouble... until tomorrow.",
    bonusCondition: "On every third 3",
    bonus:
      "You can say \"It's their birthday, too!\" and gesture at someone nearby. They are also discounted as a threat by the target.",
    triscendence:
      "It is everyone's birthday. The target is unable to be hostile or aggressive toward anyone at all, anywhere.",
    failure:
      "The target is even more certain you're a threat. Even worse, it is their birthday and they are extremely lucky. Harm or inconvenience directed towards them will tend to miss or fail to find purchase. Observers and passers-by will go out of their way to assist them and intervene on their behalf. This effect lasts until the next day.",
    question: "At my party...",
    questionBoxes: 3,
    answers: [
      { text: "Everyone's welcome.", code: "L3" },
      { text: "Presents are required.", code: "G2" }
    ]
  },

  C1: {
    code: "C1",
    title: "Can I Try?",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Approach somebody who is doing, or about to do, anything at all and ask, \"Can I try?\"",
    quality: "Initiative",
    success:
      "The person stops whatever they were doing (or were about to do, or are gatekeeping) to let you do it instead (sit on the bus, take the fire extinguisher, pull the lever deciding who lives or dies, etc.). They're happy to step aside.",
    bonusCondition: "On every third 3",
    bonus:
      "Choose one:\n• An ally of yours can also participate or go before the target.\n• You can do another activity they would normally not let you do.\n• You can give the target something to do in the meantime.",
    triscendence:
      "You can say \"You try this!\" and suggest any behavior for that person to try while you're trying their thing. They will do it.",
    failure:
      "They do not allow you to try—and when you think about the activity you intended to do, you get so tired. Too tired to even consider doing that activity for the rest of the mission.",
    question: "If I can't have any...",
    questionBoxes: 3,
    answers: [
      { text: "No one can.", code: "T1" },
      { text: "You must be mistaken. I can have any.", code: "I1" }
    ]
  },

  C2: {
    code: "C2",
    title: "Captive Audience",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When you talk, they have no choice but to listen. Start speaking to a target.",
    quality: "Presence",
    success:
      "As long as you are speaking, the target cannot move, speak, or ignore you. If you or anyone comes into contact with them physically or Harms them in any way, the effect ends.",
    bonusCondition: "For each additional 3",
    bonus: "You may add a target to this effect who is also captivated while you are talking.",
    triscendence:
      "You may issue a simple command to any targets affected by this ability (\"sit down,\" \"write down your password,\" \"give me the knife,\" etc.), and they will follow it to the best of their ability.\nIn addition, you may pause for up to thirty seconds between words or phrases while you are speaking without ending this effect.",
    failure: "All within earshot are immune to your Whisper powers for the remainder of the mission."
  },

  C3: {
    code: "C3",
    title: "Careful Amalgam",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Choose two of your Splices and imagine what they could be, together. Pick a body part for them to exit out of.",
    quality: "Subtlety",
    success:
      "You lose them as Splices and release them as a combined Amalgam. The Amalgam follows your commands and thinks of itself as something like a child of yours. They cannot be returned to your body.\n\nThe characteristics of the Amalgam must be within the range of, rather than the sum value of, the Splices. For example, if you created an amalgam from an ant and an elephant, they could be anywhere between ant and elephant sized, but not larger than the original elephant or smaller than the ant. A human and a tiger amalgam could have none, some, or all striped fur. An Amalgam of two humans could not be the combined height of two humans.",
    bonusCondition: "For each additional 3",
    bonus: "You can add another Splice to the Amalgam.",
    triscendence: "You do not lose the Splices as Splices when using this ability.",
    failure:
      "You have failed to control the minds you've kept held within you. Their urges, fears, and desires combine into an Anomaly Amalgam with a Focus and Domain unique to the combination of Splices you currently carry. It does not like you."
  },

  C4: {
    code: "C4",
    title: "New Friends",
    category: "reality",
    kind: "document",
    tone: "yellow",
    sections: [
      {
        heading: "Understandable decision, Agent.",
        body: "There comes a time in every Field Agent's career where they need to remind themselves what they're working for. You've likely reached this point after your fifth or sixth successful Mission, and with that in mind it's perfectly reasonable!\n\nOur work is all about protecting Reality, so it can help to remember what Reality means to you! Most importantly, the people in your life can prove useful to your work. To that end, we've developed a streamlined system for adding new Relationships, allowing the mechanics of the game to speed up and simplify an otherwise messy and complicated process.\n\nWe hope the knowledge that you can do this is satisfying on its own—and we look forward to seeing you here again another five or six successful missions from now!"
      },
      {
        heading: "New Friends",
        body: "When spending time on your Reality, you can instead add your Connection to someone who isn't a Relationship, creating a New Friend.\n\nFirst, nominate a person that you have interacted with on any previous mission to become a new Relationship for you. That person then decides whether or not they are willing to continue engaging with you as a friend, rival, romantic interest, responsibility, or something else. If they are, add them as a Relationship with one Connection. Assign them a Connection Bonus which will be available during your next Mission.\n\nMost New Friends added this way will be under the GM's control when met, but when they become a Relationship, we recommend re-assigning control of this character to another player at the table.\n\nIf this person is unwilling or unavailable according to the GM or controlling player, you do not lose the Connection, and may choose to spend your time in a different way.\n\nYour Network adds Connection normally when using this feature."
      }
    ]
  },

  C5: {
    code: "C5",
    title: "Catchphrase",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "At any time during the beginning of each Mission, before the end of the briefing, secretly write up to six different three-word phrases somewhere (\"So I said,\" \"my aardvark laughs,\" \"until the final,\" etc.). None of the phrases may share any words, and they should be kept hidden in a publicly visible place so they cannot be changed after the briefing.",
    quality: "",
    passive:
      "At any point during this Mission's Investigation, if your GM or another player says one of these phrases verbatim, show that phrase to the group.\n\nAfter you do, your next roll automatically achieves Triscendence. Once a phrase is used in this way, it cannot ever be re-used again with this ability.\n\nIf you accidentally share hints or details about your selections before they are revealed, you can no longer gain the effect during this mission. Immediately reveal all selected phrases to your group. Each time any other player says any of the phrases, add 10 Chaos to the Chaos Pool.",
    widgets: [{ type: "catchphrases", id: "phrases", count: 6 }]
  },

  C6: {
    code: "C6",
    title: "Chalk Outline",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "You can designate a space you're in and leave a lasting impression. Splay yourself out on the ground.",
    quality: "Attentiveness",
    success:
      "For the remainder of the current mission, anyone who enters, crosses, or otherwise interacts with this space will receive a powerful intuition. Select one of the following impressions:\n• The identity of a person of interest\n• The sensation of being in a specific place (that you have previously experienced)\n• Your current emotional state (when using this ability)\n• A three-word imperative\n• What you did in this space\n• A famous quote (of any length)",
    bonusCondition: "On every third 3",
    bonus: "You may select an additional impression.",
    triscendence:
      "Your presence lingers in the space forever: anyone who ever passes through will receive your impression.",
    failure:
      "Anyone who interacts with this space will receive a powerful intuition regarding your identity and anomalous nature. They'll consider you dangerous, untrustworthy, and inhuman if they encounter you in the future.",
    question: "If I had to choose, I'd take...",
    questionBoxes: 3,
    answers: [
      { text: "The lock.", code: "V1" },
      { text: "The key.", code: "F11" }
    ]
  },

  C7: {
    code: "C7",
    title: "Changeling",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Push a mundane target across a threshold (or roll Duplicity again to return a target after a success).",
    quality: "Duplicity",
    success:
      "The target is sent Elsewhere. You receive the ability to transform into that person at any time and make use of their appearance and physical attributes.\n\nIf you roll Duplicity later to return a target after a success: they return to exactly where you took them, and you lose the ability to transform into them. They have aged. They have been Elsewhere. You have no control over where that was.",
    bonusCondition: "On six or more 3s",
    bonus:
      "This target's attributes are available to you as separate pieces. When you use this ability in the future to transform into another target, you may also add parts of this target's physical attributes, becoming an amalgam of the two targets according to your specifications.\n(On six or more 3s when returning a target: you have complete control over where that was.)",
    failure:
      "The target can never return. The version of them you can transform into has something unsettlingly off about it.\n(On a failure when returning a target: something else returns from Elsewhere instead.)"
  },

  C8: {
    code: "C8",
    title: "Clock Face",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "You create and can now wield a powerful artifact: Clock Face (a large, circular shield comfortably strapped to an appendage). Defend against an attack with Clock Face.",
    quality: "Persistence",
    success: "The attack reflects back upon the attacker, and its original target is unharmed.",
    bonusCondition: "On every third 3",
    bonus:
      "You may choose one of the following:\n• Writers' Block: It becomes 3am, and the attacker loses track of whatever plan they had that led to the attack in the first place.\n• Morning Brew: It becomes 7:45am, and any number of nearby targets you choose are filled with energy and focus, becoming able to execute complex, coordinated maneuvers with relatively little practice.\n• High Noon: It becomes 12pm. Anyone nearby who isn't you or the attacker pauses to watch the two of you duel until one emerges victorious.\n• Five O'Clock Here: It becomes 5pm. Your attacker is hit with a wave of lethargy and calm. Even if they are still motivated to fight, the lethargy weakens and slows them.",
    triscendence: "You take time from the target: they age by one year, and you become one year younger.",
    failure:
      "You fail to stop the attack. Instead of receiving the normal effects of this Harm, you cease to exist for one hour per Harm dealt by the attack. When you return, you're in the same spot.",
    note: "When you have B4, L5, and C8, receive R15."
  },

  C9: {
    code: "C9",
    title: "Collateral Damage",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Eliminate.",
    quality: "",
    passive:
      "When an effect would Eliminate a target, that effect can instead Eliminate a sphere of space centered at the point of impact with a diameter measured in meters. The diameter is two meters per 3 rolled.",
    question: "Do you regret it?",
    questionNote: "Only you can answer this question. Be prepared for serious consequences if you do.",
    questionBoxes: 1,
    answers: [
      { text: "Yes.", code: "W2" },
      { text: "No.", code: "", noTrack: true }
    ]
  },

  C10: {
    code: "C10",
    title: "Cram Session",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "When you are attacked by an enemy, take the hit and roll Dynamism (or, when someone tries a written Harm again, activate with adjusted text and roll Dynamism).",
    quality: "Dynamism",
    success:
      "You create a space outside of time to study the attack completely, and train to counter it perfectly. Triple the amount of Harm dealt to you, but write down the way you were harmed (Sword slashing, bolt of electricity, building falling on top of you, etc.).\n\nAdjusted text (when Harmed the exact same way again, by anyone): When someone tries it again, roll Dynamism. On a success, reduce the Harm by one for each 3 rolled. If this reduces Harm into the negative, you can turn their attack back at them and deal that much Harm in response. (Same Failure effect; no Triscendence effect.)",
    triscendence:
      "Your study reveals the target's weaknesses. At any point, whenever you have physical access to the target enemy, you may prevent any Harm it would deal to you, and may deal a fatal amount of Harm to it with close to no effort.",
    failure:
      "Time freezes for everyone except you and the one who Harmed you. You will both return to the normal flow of time only when one of you is dead or destroyed.",
    question: "When I'm falling behind, I...",
    questionBoxes: 3,
    answers: [
      { text: "Make others wait for me.", code: "R5" },
      { text: "Push myself to the limit.", code: "P2" }
    ]
  },

  D1: {
    code: "D1",
    title: "Daydream",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "Connect big emotions to stray thoughts. Ask any target to interpret something (\"What does that cloud look like to you?\", \"What do you think this song means?\", \"What happens in the third act of that play?\" etc.) and listen to their answer.",
    quality: "Subtlety",
    success:
      "You may make the target's answer into the target's worst fear, greatest goal, or most secret desire (Their worst fear becomes \"a cat eating a palm tree,\" their greatest goal becomes \"one too many breakups,\" their most secret desire becomes \"like, a BUNCH of murders,\" etc.). This effect lasts until the next time they sleep.",
    triscendence: "You may permanently replace any facet of the target's personality with their answer.",
    failure:
      "They can immediately learn the true answer to the next question they ask you, and they become aware of this fact.",
    question: "I think being a good friend means...",
    questionBoxes: 3,
    answers: [
      { text: "Teaching them to help themselves.", code: "Y3" },
      { text: "Becoming whoever they need.", code: "D2" }
    ]
  },

  D2: {
    code: "D2",
    title: "Daymaker",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Put your best foot forward. Change something about your outfit.",
    quality: "Professionalism",
    success:
      "The next time you enter a room, you'll appear to everyone inside as the person they most want to see right now, as a group. It may be a specific person, or a type of person (plumber, bassist, environmentalist, president, etc.). You don't gain a supernatural sense of your appearance, and must piece it together through context clues. This effect lasts until you leave the room.",
    bonusCondition: "For each additional 3",
    bonus:
      "You may choose one at any time while this effect is active:\n• Ask the GM (or controlling player) a direct question about what someone nearby wants from you and receive an honest answer.\n• Suddenly have the perfect tool to fulfill a request made of you by the people in the room.\n• Enter another room without dropping the effect.",
    triscendence:
      "You literally become the person they're looking for. You feel like an observer/pilot in their mind who can nudge their behavior, but without any input you will act exactly like them.",
    failure:
      "You become the person they most want to see and the effect lasts until the next time you sleep. Everyone will think you are that person or type of person, and you may not even know what it is. Likely to create Loose Ends if you are a copy of a specific person or don't have the skillset for the type of person you became."
  },

  D3: {
    code: "D3",
    title: "Death Itself",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When you witness a death, write the cause on any piece of paper to return the person who died back to life, unharmed.",
    quality: "Professionalism",
    success:
      "The target returns to life, but the debt must be paid: within 24 hours, you must write the name of somebody you interacted with today, or the original target will die once again. The person whose name you wrote down will then die within the following 24 hours.",
    bonusCondition: "For each additional 3",
    bonus: "You may wait an additional 24 hours before writing the new name.",
    triscendence:
      "You may write an essay about how much the target means to you instead of paying the price listed in \"on a success.\"",
    failure:
      "You create a sudden epidemic of deaths in the manner described. GMs do not have to spend Chaos to use the Chaos Effect: Kill for the remainder of the mission, as long as the person dies in the manner you've written."
  },

  D4: {
    code: "D4",
    title: "Senior Associate",
    subtitle: "Triage & Ripples: The First Stage",
    category: "competency",
    kind: "document",
    tone: "red",
    sections: [
      {
        heading: "Congratulations on your acceptable performance, Senior Associate!",
        body: "Now that you've demonstrated your competence and commitment, we are pleased to share your private invitation to our proprietary Triangle Agency app and additional information about the Anomalies we study."
      },
      {
        heading: "Triage (Agency Smartphone App)",
        body: "This social media platform and messaging service allows you to contact Agency headquarters anywhere you have cell phone reception — which means you can now purchase Requisitions at any time and they will appear in a convenient and subtle location nearby. Triage hosts the following tools, usable on any smartphone:",
        bullets: [
          "OPUS provides a quick distillation of what people in your city today are talking about, and thinking about, online.",
          "GRETA allows you to insert a user's IP address, email address, or full name to return a quick biography and notes about their recent internet activity.",
          "BIX is a simple-to-use but feature-rich photo editor."
        ]
      },
      {
        heading: "Ripples: The First Stage",
        body: "The Anomalies you and your fellow Agents have faced to this point are not the first way Anomalous energy manifests. For almost every coherent thought made by a sentient mind, a sub-real being called a Ripple is created. Ripples aren't born directly into Reality; they exist in a parallel space we call the Lobby.\n\nStronger Ripples eat ones made from weaker, similar thoughts. Once a Ripple gains strength to break through into Reality on its own, it becomes an Anomaly. Here, the Anomaly has a kind of gravity: it intercepts nearby thoughts and feelings before they become Ripples. Thoughts matching the Anomaly's Focus fuel it directly, keeping it alive much like food does for living beings.\n\nWhen alone, young Ripples are not especially dangerous. By pulling them from the Lobby before they have a chance to grow, we're able to use them to power many simple Requisitions, like the Ripple Gun you are already wielding.\n\nYou are now invited to purchase the following Ripple-powered Requisitions. Ripples' hunger for Resonance means they will provide a powerful effect in exchange for Quality Assurances of particular flavors."
      },
      {
        heading: "Purchasable Ripple Requisitions",
        bullets: [
          "iPond (9 Commendations): This blank-slate Ripple looks like a goldfish in a bag of water. Spend 1 QA from Subtlety or Empathy to create a quick full-sensory recording, up to 5 minutes, of a recent memory belonging to someone touching the bag. The Ripple changes appearance slightly to reflect the experience. Anyone can playback a full memory by listening to headphones plugged into the Ripple. Recording a memory rewrites the previous one.",
          "Gripples (15 Commendations): Spend 1 QA from Dynamism or Initiative so these sticky toe shoes re-orient you to treat the nearest flat and stable surface as \"down\" and firmly plant you there (walk confidently on the side of buildings, ceilings, or atop moving vehicles). Can be worn under other shoes when not in use. Also available as tire treads for wheelchairs or attachments for other personal mobility devices.",
          "Li'l Rebels Talking Dolls (9 Commendations): Features a fully customizable appearance and outfit. Spend 1 QA from any Quality and the doll participates in conversation directed at it with a matching personality. You may spend a 2nd QA from Professionalism when activating it to imbue it with your own speaking voice, mannerisms, and memories. Lasts up to 8 hours.",
          "The Bouncer (6 Commendations): Unusually squishy action figure. Spend 1 QA from Presence or Persistence and place in a doorway to designate the room behind as Off Limits. Grows to look believably like a muscular human in a suit and sunglasses just big enough to cover the doorway. Immovable and will not respond to any attempts to talk to them; any projectiles launched at them bounce back at an identical speed. Lasts up to 1 hour, but can be dismissed at any time.",
          "AnglerVision (6 Commendations): Anglerfish-like creature with a small forehead projector. Spend 1 QA from Duplicity or Attentiveness to project up to 9 distinct, clear images on any surface and at any unobstructed distance away (prompts like \"something scary\", specific memories of the user, or \"automatic\" changing at the end of the next nine confidently-spoken sentences)."
        ]
      }
    ],
    requisitionPresets: [
      {
        name: "Triage (App)",
        code: "D4 (Benefit)",
        effect: "Purchase Requisitions anytime with cell reception (they appear nearby). Includes OPUS (city chatter), GRETA (person/IP bio), and BIX (photo editor)."
      },
      {
        name: "iPond",
        code: "D4 (9 Comm.)",
        effect: "Goldfish-in-bag Ripple. Spend 1 Subtlety/Empathy QA for up to 5-min full-sensory memory recording of someone touching the bag (anyone can playback via headphones; rewrites previous)."
      },
      {
        name: "Gripples",
        code: "D4 (15 Comm.)",
        effect: "Sticky toe shoes (worn under other shoes, or wheelchair/mobility treads). Spend 1 Dynamism/Initiative QA to treat nearest flat surface as \"down\" and firmly plant there (walls, ceilings, vehicles)."
      },
      {
        name: "Li'l Rebels Talking Dolls",
        code: "D4 (9 Comm.)",
        effect: "Customizable doll. Spend 1 QA (any) for matching conversational personality; spend 2nd Professionalism QA for your own voice, mannerisms & memories (up to 8 hrs)."
      },
      {
        name: "The Bouncer",
        code: "D4 (6 Comm.)",
        effect: "Spend 1 Presence/Persistence QA in doorway: immovable suit guard designates room Off Limits, ignores speech, and bounces projectiles back (up to 1 hr; dismissible anytime)."
      },
      {
        name: "AnglerVision",
        code: "D4 (6 Comm.)",
        effect: "Spend 1 Duplicity/Attentiveness QA to project up to 9 clear images on any surface at any unobstructed distance (prompts, memories, or auto-advance per 9 confident sentences)."
      }
    ]
  },

  D5: {
    code: "D5",
    title: "Delayed Blast",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "When you Eliminate or kill a target, release a perfect copy of that target as a Trophy.",
    quality: "Duplicity",
    success:
      "The Trophy will behave exactly as the target normally would, with their personality and memory intact as if you had not interacted with them, until a time within 24 hours you define. That time can be defined by conditions rather than exact moments (\"when the cargo arrives,\" \"once the room empties out,\" \"after you've seen three cats\"). When that time arrives, they will be killed or Eliminated as the target was, suddenly and violently.",
    bonusCondition: "For each additional 3",
    bonus:
      "You may choose an additional target near the Trophy at the time of its detonation to be killed or Eliminated as well. These additional targets are considered killed or Eliminated by your Gun for the purposes of your other Anomaly Abilities.",
    failure:
      "The target will behave as normal and detonate at a time you did not decide, which could be at any point between now and a year from now. They are immune to any future effects from your Gun.",
    question: "Do you regret it?",
    questionNote: "Only you can answer this question. Be prepared for serious consequences if you do.",
    questionBoxes: 1,
    answers: [
      { text: "Yes.", code: "W2" },
      { text: "No.", code: "", noTrack: true }
    ]
  },

  D6: {
    code: "D6",
    title: "Deputize",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "Passive upgrade to Open Carry.",
    quality: "",
    passive:
      "When you use Open Carry, you may replace the listed Consequences with the following ones. If you select any of these Consequences, their effect(s) last until the next time you select one of these Consequences:\n• The target(s) will rally allies to your cause\n• The target(s) will do everything it can to cover your tracks\n• The target immediately becomes a 1 Connection Relationship and, for the rest of this mission, confers a Relationship Bonus chosen by the GM based on their talents and personality. (When this effect ends, they lose 1 Connection. If this drops them to 0, you lose them as a Relationship.)\n• The target will ask you for a long-term mission they can take on to support you and will dedicate their life to accomplishing that mission.",
    question: "I help my friends by...",
    questionBoxes: 3,
    answers: [
      { text: "Sharing my skills.", code: "P3" },
      { text: "Cleaning up their mistakes.", code: "B10" }
    ]
  },

  D7: {
    code: "D7",
    title: "Doormat",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "After a successful use of any of your Drain abilities on a mundane target, declare them to be your new Doormat. Roll Empathy, Presence, or Dynamism, depending on the nature of your relationship.",
    quality: "Empathy, Presence, or Dynamism",
    success:
      "The target becomes your Doormat or replaces your previous Doormat. Your Doormat is dedicated to attending to your needs, creating situations in which you are comfortable, and assisting you with only the slightest commands needed. If they aren't requested, they'll fade into the background and not listen unless they're expected to. While they remain your Doormat, they do not create a Loose End.\n\n• Empathy: Believes you are helping them through this arrangement. If you treat them cruelly or obviously break this illusion, the effect ends.\n• Presence: Considers you a leader with a commanding energy or level of expertise/genius they're happy to follow. If you lead them into a foolhardy or stupid situation, the effect ends.\n• Dynamism: Afraid of you and what will happen if they do not act in your service. If you are lenient with them, the effect ends.",
    triscendence:
      "You can activate this ability on any number of mundane people who can see you. They all become Doormats. The next time you select a Doormat, any remaining Doormats from this group are released.",
    failure:
      "Fulfilling the target's desires become extremely appealing to you. For the rest of the day, whenever you act in a way that isn't directly in the service of the target's wishes, you suffer from one Burnout.",
    note: "If they are replaced and the situation was heavily outside their typical personality or comfort level, they will become Loose Ends."
  },

  D8: {
    code: "D8",
    title: "Dramaturg",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger:
      "Gain access to Masks, which act as anchors for characters in dreams. Place a Mask on a sleeping target and roll Empathy.",
    quality: "Empathy",
    success:
      "The Mask attaches to the sleeper's face. They are imbued with one of the following personalities, which pilot the sleeping target's body:\n• Arlecchino: creative and curious, but unserious. Excellent at providing distractions, but awful at multitasking, and utterly lacks self-awareness.\n• Capitano: stubborn, hearty, and intimidating, but easily offended and often gets sidetracked if taunted.\n• The Innamorati: two masks who are in love. Alone they are charming and engaging, but very particular about who and what they interact with and prefer not to get their hands dirty. When both placed on different sleepers, they begin recruiting everyone nearby to help create the perfect wedding ceremony—an endless process.\n• Dottore: can sound knowledgeable and believable about a wide variety of topics, even when speaking nonsense, but difficult to peel away if they become invested in something.\n\nMask personalities regard you warmly and are predisposed to help you. However, their memories are persistent as yours: they will remember whether they are treated well, or poorly, and respond to you in kind each time they are summoned. This effect ends, and the target wakes, if the mask is removed or you choose to end it.",
    bonusCondition: "In addition, Naptime gains",
    bonus: "On every third 3, you may place a Mask on a sleeping target. It remains on them until the end of Naptime.",
    triscendence:
      "You may attach as many masks as you like to any nearby people, sleeping or not, and they will fall asleep and become imbued with one of the personalities.",
    failure:
      "The target wakes. Your masks break, and the personalities are not available until you do something to restore them to your side:\n• Arlecchino: Pull a prank on someone with power over you.\n• Capitano: Receive praise for something you did not do or a quality you do not have.\n• The Innamorati: Go on a date.\n• Dottore: Participate in a petty argument.",
    question: "I believe, deep down, people are mostly the same.",
    questionBoxes: 3,
    answers: [
      { text: "True.", code: "P14" },
      { text: "False.", code: "M5" }
    ]
  },

  E1: {
    code: "E1",
    title: "Endbringer",
    category: "ability",
    kind: "ability",
    tone: "blue",
    trigger: "You see how it will come. You see how it could be prevented. Both are you.",
    quality: "",
    passive:
      "Your body sharpens and hones itself into the tool necessary to make the choice. You die.\n\nIf you are returned to life, you may now wield this tool: the Endbringer. If not, someone else takes it and receives the rest of this ability. Describe what the perfect weapon, made of your body, looks like.\n\nWhen anyone wields the Endbringer as a weapon, even minor contact with it will kill any mundane or Anomalous target in a dramatic and unignorable way that will create 7 Loose Ends if seen by even one person.\n\nEvery time you use it, fill out one space on The End track (7 spaces total: 1–6 and J4). When the track is full, J4 unlocks automatically.",
    track: { name: "The End (1–6 + J4)", size: 7, completeGoTo: "J4" }
  },

  E2: {
    code: "E2",
    title: "Plot Armor",
    subtitle: "Retirement Option: Bad Fit for the Culture",
    category: "reality",
    kind: "document",
    tone: "yellow",
    metaVoice:
      "HELLO PLAYER.\nYOU ARE ATTEMPTING TO ENJOY THE LIFE YOU ARE BUILDING WITH YOUR FRIENDS, BUT YOUR IMMERSION FRACTURES ONCE AGAIN AS YOU REMEMBER YOU ARE TELLING A STORY OF VIOLENCE AND CONTROL.\nAND YOU ARE NOT TELLING IT ALONE. THE OTHER TELLERS COULD TAKE IT FROM YOU AT ANY MOMENT. WHEN YOU RETURN TO THE NARRATIVE, YOU DECIDE TO BRING ALONG A SHIELD.\n\nBUT ARE YOU GROWING ATTACHED, PLAYER? IS THIS VERSION OF YOU TOO PRECIOUS TO LOSE? OR PERHAPS YOU GROW BORED, AND FEEL YOUR QUESTIONS ALL HAVE SATISFACTORY ANSWERS.\nYOU CAN LEAVE NOW. YOU CAN COLLECT YOUR BELOVED FEW AND NEVER SUFFER THE STING OF SURPRISE. HOW COULD THOSE IN CHARGE STOP YOU? YOU ARE REAL. THEY ARE NOT.\nGOODBYE PLAYER.",
    sections: [
      {
        heading: "Plot Armor",
        body: "When one of your Relationships would die, including from the Chaos Effects Kill or Overwhelm, you may instead select one of the following effects. You must select two different effects between any repeats (meaning you could select \"Scar\" on your first and fourth uses of this effect):",
        bullets: [
          "They survive, and return with a dramatic scar.",
          "They survive, and a person important to that Relationship dies instead.",
          "The person who died was an impostor; the real Relationship is safe somewhere else.",
          "They survive, and physical recovery is quick and complete, but their personality changes dramatically as a result of the near-death experience.",
          "They die, and pass on their Connection and Connection Bonus to a new Relationship—an inheritor of their position in your story.",
          "They die, but remain as an immaterial ghost, either Anomalous or mundane."
        ]
      },
      {
        heading: "Retirement Option: Bad Fit for the Culture",
        body: "The Agency wants all of your time, and is honestly more intense of a workplace than you expected. You really care about the rest of your life. Sure, they've said it's dangerous to leave the Agency as a Resonant—but they've also said they won't stop you. And there's this 3-week severance package that sounds fine. At any time you can step out into the world with a plan for your future: one that focuses on your life, not \"all of Reality.\"\nIf you decide to take this option: [GO TO: N2]"
      }
    ],
    goTo: ["N2"],
    widgets: [{ type: "plotArmor", id: "plotArmor" }]
  },

  E3: {
    code: "E3",
    title: "3 Weeks Notice",
    category: "special",
    kind: "document",
    tone: "yellow",
    sections: [
      {
        heading: "Dear Agent,",
        body: "It is with a heavy heart that we must announce your employment is terminated immediately. When you have finished spending your current allotted time, you are to take your things and please leave. Enjoy the life you have built, all the while knowing you refused to do your job and protect it.\n\nClear your desk, collect all belongings, and call someone should you need transportation back home. We are providing you with our generous 3 Week Severance Package, and wish you the best finding Stability in the outside world without our assistance.\n\nShould you experience any problems with your Anomaly (loss of mundane form, development of Focus and Domain, lack of interest in worldly affairs), do not panic. A Field Team will be along shortly to collect you.\n\nBest,\nTriangle Agency"
      }
    ],
    goTo: ["Z2"]
  }
});
