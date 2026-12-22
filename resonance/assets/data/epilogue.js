window.FFR_CHAPTERS = (window.FFR_CHAPTERS || []).concat([{
  n: 9, roman: "EX", id: "epilogue", title: "Beyond the Credits",
  region: "Dragon's Maw & endgame", levels: "Lv 55–99", shards: 1, party: "Post-game · No trophies are missable",
  intro: "Load your clear save to finish the collection. Dragon's Maw is the last story-style dungeon, and the small island outside it is the best place to farm EXP, MRP and gil. The remaining big targets are Ultima Weapon, the Colosseum's Champion League and Omega, plus the 99th Tablet Shard.",
  route: [
    "Before Dragon's Maw, buy eight Adept's Armlets from the weapons vendor on the airship. Each doubles the wearer's EXP.",
    "Prioritize Victoria's Mastery Rank. At Rank 7 she gives MRP Gain +50%, which any character can equip.",
    "Fly to the southern tip of Pharm and land at Dragon's Maw. Beat Intangir at the entrance, then Rogue Magitek Weapon halfway through.",
    "Collect all seven chests, including Excalibur for Rain, Masamune for Lasswell, Analysis Hammer, Sniper's Eye and the 99th Tablet Shard.",
    "Turn in the 99th shard at Oblivion Palace for Lightbringer. Finish the Colosseum leagues for Adamantite, Gaia Hammer and Ancient pieces.",
    "Unlock Titan with the Gaia Hammer, then Bahamut after collecting the other eight Espers. Finish Aileen's weapons and the Chamber of Arms.",
    "Defeat Ultima Weapon at Ardra Crater for the Ultima Reactor. Fight Omega only when your main party is level 99 with maxed Visions."
  ],
  steps: [
    { title: "Before Dragon's Maw", route: [0, 1] },
    { title: "Dragon's Maw", route: [2, 3], pickups: [0], bosses: ["intangir", "rogue-magitek"] },
    { title: "Collection checklist & endgame", route: [4, 5, 6], pickups: [1] }
  ],
  callout: { title: "Best farming spot", text: "The small island outside Dragon's Maw has three enemies: Metal Gigantuar (150,000 EXP, 14 HP, use multi-hit attacks), Gigantuar (600 MRP, weak to Ice and Water) and King Gil Snapper (28,000 gil, weak to Ice, absorbs most other elements). On Expert, each win gives 1.5× MRP. Equip Adept's Armlets for EXP and use Victoria's MRP Gain +50%." },
  pickups: [
    { group: "Dragon's Maw", items: [
      { id: "c9-armlets", name: "Eight Adept's Armlets", note: "Buy one for each party member from the weapons vendor on the airship. Each doubles EXP earned by its wearer.", type: "gear" },
      { id: "c9-maw-starter", name: "Analysis Hammer & Chef's Knife ×3", note: "Analysis Hammer is at the dead end after the first upward loop. Chef's Knife ×3 is to the right after the bridge.", type: "gear" },
      { id: "c9-maw-shard", name: "Tablet Shard #99", note: "In the open area north after Rogue Magitek Weapon. Turn it in at Oblivion Palace for Lightbringer.", type: "shard" },
      { id: "c9-maw-loot", name: "Elixir ×2, Sniper's Eye & Magicite Cryst", note: "Elixir ×2 east before the northern path; Sniper's Eye at the dead end to the right later; Magicite Cryst north just before the save point.", type: "consume" },
      { id: "c9-excalibur", name: "Excalibur", note: "Take the northern path, then go west. A legendary sword for Rain.", type: "gear" },
      { id: "c9-masamune", name: "Masamune", note: "Go northwest before going northeast near the end. A legendary katana for Lasswell.", type: "gear" }
    ]},
    { group: "Collection checklist", items: [
      { id: "c9-shards-99", name: "All 99 Tablet Shards turned in", note: "All 25 boxes at Oblivion Palace. The final rewards include the Ancient Firearm (76), Adamantite (80), Ancient Whip (84), Adamantite (89), Arch Drain (94) and Lightbringer (99).", type: "shard" },
      { id: "c9-colosseum", name: "Gladiator League cleared", note: "Rewards Magicite Cryst ×2, Reflect Ring, Barrier Ring and Protect Ring. Unlocks Magicite in the Colosseum shop.", type: "quest" },
      { id: "c9-titan-bahamut", name: "Titan & Bahamut Espers", note: "Use the Gaia Hammer from Fledgling Battle 5 on the boulder east of Siren's Tower. After you have the other eight Espers, board the airship and talk to Evan at the helm to start Bahamut.", type: "vision" },
      { id: "c9-sephiroth", name: "Sephiroth Vision", note: "Whirlpool Hollow. Lv 45, 250,000 HP. Weakness changes by phase; collect him for the 26th Vision.", type: "vision" },
      { id: "c9-aileen", name: "Aileen's weapons for all eight", note: "One Adamantite per character. Sources: three from the Colosseum (Fledgling 1, Brawler 2), two from Tablet Shards at 80 and 89, one in Rugged Mountain Path, one from the radar north of Olderion, and one from a merchant ship.", type: "quest" },
      { id: "c9-chamber", name: "Twelve Legendary Arms", note: "Offer each Ancient piece at its altar in the Chamber of Arms and beat the Lv 50 guardian. At character Lv 70 you can refight it at Lv 75 for the + version.", type: "quest" }
    ]}
  ],
  bosses: [
    { id: "intangir", name: "Intangir", lvl: "52", hp: "300,000", weak: ["Earth", "Light", "Dark"], resist: "Absorbs Fire, Ice, Thunder, Water, Wind; physical attacks counter", place: "Dragon's Maw entrance", badge: "Dungeon boss",
      prep: "Magic-only party. Shellga for the death Meteor. Do not use physical attacks to wake it.",
      tips: [
        "Intangir opens with Slumber. Any physical hit that wakes it triggers a Meteor counter, including Archwitch Fina's Queenly Whip, which is physical despite being Dark.",
        "Build around magic users and Earth, Light or Dark magic. It absorbs the other five elements, so check every attack.",
        "Meteor comes once more as it dies. Have Shellga up and full HP for the finishing blow."
      ] },
    { id: "rogue-magitek", name: "Rogue Magitek Weapon", lvl: "63", hp: "573,000", weak: ["Thunder", "Water"], resist: "Halves Fire, Ice, Wind, Earth; immune Dark", place: "Dragon's Maw, halfway", badge: "Dungeon boss",
      prep: "Fina with Reraise (Lv 59). Thunder/Water attackers. Save Limit Bursts for the Overheat turn.",
      tips: [
        "Blaster KOs one character 60% of the time. Keep Reraise on Fina for the whole fight and revive immediately after Blaster.",
        "Below half HP, Haywire gives it three actions per turn until it Overheats and loses a turn. Spend your Limit Bursts on the Overheat turn.",
        "Heal the whole party before the last few hits: it fires Wave Cannon as it dies."
      ] }
  ],
  optional: [
    { name: "Ultima Weapon", lvl: "70", hp: "3,900,000", weak: "Water, Wind (mode 1); changes by mode", tip: "Ardra Crater, post-game. Four modes cycle every five turns, each with its own weaknesses. Heal before every fifth turn and after every Stagger." },
    { name: "Omega", lvl: "99", hp: "9,999,999", weak: "Thunder", tip: "Champion League final at the Colosseum. Leave it until the party is Lv 99 with maxed Visions and Legendary Arms. Not needed for the platinum." }
  ]
}]);

window.FFR_EXTRA = {
  choices: [
    { id: "rain", who: "Rain", chapter: 1, when: "Before entering Earth Shrine", options: [
      { label: "Offer to lead the way.", reward: "+3 Strength" },
      { label: "Say the party should be ready to fall back.", reward: "+3 Stamina" },
      { label: "Stress that coordination is key.", reward: "+3 Spirit" }
    ]},
    { id: "fina", who: "Fina", chapter: 1, when: "On the ship after Siren's Tower", options: [
      { label: "Say you will rely on her strength.", reward: "+10 MP" },
      { label: "Say not everything in fighting is offense.", reward: "+3 Stamina" },
      { label: "Tell her not to sell herself short.", reward: "+3 Spirit" }
    ]},
    { id: "lid", who: "Lid", chapter: 3, when: "Airship conversation about her brother", options: [
      { label: "Promise the party will have her back.", reward: "+3 Strength" },
      { label: "Suggest there is a reason for her brother's change.", reward: "+3 Magic" },
      { label: "Say siblings are still siblings, wherever they are.", reward: "+3 Stamina" }
    ]},
    { id: "nichol", who: "Nichol", chapter: 3, when: "After the Water Shrine sequence", options: [
      { label: "Ask him to give strategy pointers again.", reward: "+30 HP" },
      { label: "Say the party has his back as a proper team.", reward: "+3 Magic" },
      { label: "Tell him to be himself and speak freely.", reward: "+3 Speed" }
    ], note: "Four current sources report +30 HP; one older guide says +10. +30 HP is the cross-source value." },
    { id: "lasswell", who: "Lasswell", chapter: 4, when: "Rebel Hideout, after the Weapons Factory", options: [
      { label: "Notice his magic has more kick.", reward: "+10 MP" },
      { label: "Say the Ignis fight will leave its mark.", reward: "+3 Strength" },
      { label: "Say he seems to be moving quicker.", reward: "+3 Speed" }
    ]},
    { id: "jake", who: "Jake", chapter: 5, when: "Before boarding the airship at the start", options: [
      { label: "Tell him you are glad to have him and will count on him.", reward: "+30 HP" },
      { label: "Say his rifles will come in handy.", reward: "+3 Strength" },
      { label: "Say you will fight for the world together.", reward: "+3 Stamina" }
    ]},
    { id: "sakura", who: "Sakura", chapter: 5, when: "When she agrees to travel with you in Sunioo", options: [
      { label: "Say her magic can finally match the Sworn Six.", reward: "+10 MP" },
      { label: "Call her wise and thank her for making you reflect.", reward: "+3 Magic" },
      { label: "Promise she will never be bored traveling with you.", reward: "+3 Spirit" }
    ]},
    { id: "afina", who: "Archwitch Fina", chapter: 6, when: "Research Center Ruins, after the White Jade Stone", options: [
      { label: "Say she looks sad.", reward: "+10 MP" },
      { label: "Say of course you are worried about her.", reward: "+3 Magic" },
      { label: "Give a hesitant \"sort of\" answer.", reward: "+3 Spirit" }
    ]}
  ],
  quests: [
    { chapter: 1, name: "Dream of an Idealist", start: "Courtyard fountain man, Royal Capital; turn in at Kol", reward: "Flamberge + 500 gil", boost: false },
    { chapter: 1, name: "Secrets Unearthed", start: "Item shop, Felicitas", reward: "Terra Vision, Magicite Shard, Monk's Prayer Beads", boost: false },
    { chapter: 1, name: "The Weight of Mercy", start: "Rolan, Grandport Harbor", reward: "Iwakirimaru + 500 gil", boost: false },
    { chapter: 1, name: "Rear Support, Ahoy!", start: "Chocobo coachman, Grandport", reward: "Magicite Shard + 500 gil", boost: false },
    { chapter: 2, name: "Elven Maven", start: "Silvia, Dilmagia noticeboard", reward: "Magicite Shard + 800 gil", boost: false },
    { chapter: 2, name: "Lyrical Riddles", start: "Roy, Dwarven Forge", reward: "Magicite Shard + 800 gil", boost: false },
    { chapter: "2–6", name: "Mechabo quest line", start: "Verun, Dwarven Forge; parts across several regions", reward: "Magicite Shards → Magicite → Magicite Cryst; ultimate Mechabo", boost: false },
    { chapter: 3, name: "Medicinal Mission", start: "Sarah, Olderion", reward: "Magicite Shard + 1,500 gil. Gather ingredients; do not pay 50,000 gil.", boost: false },
    { chapter: 3, name: "The Tide from the Sky", start: "Soldier, Amore", reward: "Magicite Shard + 1,500 gil", boost: false },
    { chapter: 5, name: "The Call from Beyond", start: "Residential District station, Zoldaad", reward: "Magicite + Camille Vision", boost: false },
    { chapter: 5, name: "O General! My General!", start: "Ozetta, Castle Plaza, Zoldaad", reward: "Magicite Cryst + Wilhelm Vision", boost: false },
    { chapter: 5, name: "Rogue Rebel", start: "Simon, Rebel Hideout. Password: Wild Rose", reward: "Magicite + Rose Circlet", boost: false },
    { chapter: 5, name: "Forger of Wills", start: "Aileen, Dilmagia", reward: "Magicite + Aileen Vision + Adamantite forging", boost: false },
    { chapter: 5, name: "Victoria Revivified", start: "Victoria, Mysidia", reward: "Magicite + Victoria Vision", boost: false },
    { chapter: 5, name: "Nichol's Duty", start: "Nichol, Olderion", reward: "Enchanted Ring + Leviathan Esper; Nichol HP +100, MP +30, Magic +30, Speed +20", boost: true },
    { chapter: 5, name: "Beyond the Blue", start: "Lid, Dilmagia shipyard", reward: "Chocobo Nitro; Lid HP +100, MP +30, Strength +25, Magic +25", boost: true },
    { chapter: 6, name: "Shimmering Reflections", start: "Fina, Mysidia", reward: "Blessed Pendant; Fina HP +100, MP +30, Spirit +30, Magic +20", boost: true },
    { chapter: 6, name: "Last Respite", start: "Archwitch Fina, Grandshelt", reward: "Moonlight Ring; HP +100, MP +30, Magic +30, Strength +20", boost: true },
    { chapter: 6, name: "Token Legacy", start: "Rest at any inn with Jake after Chapter 5 begins", reward: "Trick Coin; Jake HP +100, MP +30, Strength +30, Stamina +20", boost: true },
    { chapter: 6, name: "Errand's End", start: "Wanted poster in Zoldaad after Token Legacy", reward: "Magicite", boost: false },
    { chapter: 6, name: "Iron Splitter", start: "Bladerain Stele, Gronoa", reward: "Magicite Cryst + Odin Esper", boost: false },
    { chapter: 7, name: "The Twin Titleholders", start: "Lasswell, inn in Gaberada", reward: "Crest of Criticality; Lasswell HP +100, MP +30, Strength +30, Speed +20", boost: true },
    { chapter: 7, name: "The Shield of the Weak", start: "Charlotte, Grandshelt", reward: "Magicite Cryst + Charlotte Vision", boost: false },
    { chapter: 7, name: "The Admirable Apprentice", start: "Ayaka, Sian", reward: "Magicite Cryst", boost: false }
  ],
  shardTotals: [
    { chapter: 1, region: "Grandshelt", count: 12 },
    { chapter: 2, region: "Dirnado", count: 15 },
    { chapter: 3, region: "Olderion", count: 15 },
    { chapter: 4, region: "Zoldaad", count: 15 },
    { chapter: 5, region: "Mysidia & skies", count: 17 },
    { chapter: 6, region: "Gronoa", count: 13 },
    { chapter: 7, region: "Pharm & Wandering Lands", count: 8 },
    { chapter: 8, region: "Crystal Tower", count: 3 },
    { chapter: 9, region: "Dragon's Maw", count: 1 }
  ],
  shardRewards: [
    { chamber: "1-Star", boxes: [["3", "Vitality Charm"], ["6", "Earrings"], ["9", "Magicite Shard"], ["12", "Stagger Ring"], ["16", "Dreadwing Mallet"], ["20", "Compound Bow"], ["24", "Magicite Shard"], ["28", "Astral Jacket"]] },
    { chamber: "2-Star", boxes: [["32", "Cure Drop"], ["36", "Celaeno Fragments"], ["40", "Magicite"], ["44", "Phantom Robe"], ["48", "Repeater Rifle"], ["52", "Protective Gear"], ["56", "Briar Edge"], ["60", "War Pick"]] },
    { chamber: "3-Star", boxes: [["64", "Magicite Cryst"], ["68", "Mirage Jacket"], ["72", "Sundering Odachi"], ["76", "Ancient Firearm"], ["80", "Adamantite"], ["84", "Ancient Whip"]] },
    { chamber: "4-Star", boxes: [["89", "Adamantite"], ["94", "Arch Drain"], ["99", "Lightbringer"]] }
  ]
};
