window.FFR_CHAPTERS = (window.FFR_CHAPTERS || []).concat([{
  n: 7, roman: "VII", id: "reckoning", title: "Reckoning",
  region: "Pharm, Sian & Wandering Lands", levels: "Lv 46–50", shards: 8, party: "Full roster · Visions: Charlotte · Optional quests boost Lasswell, Jake and Charlotte",
  intro: "Reckoning is a tighter story route with four rematches. Before Sian, finish the Lasswell and Charlotte substories for permanent boosts and a new Vision. The late-game shops sell resistance accessories for every element; buy the ones that match each boss. The Wandering Lands cannot be reached by simply flying into the storm.",
  route: [
    "Start The Twin Titleholders at the Gaberada inn. Beat Adamandelion on the island near Olderion, then visit the Lost Cave north of Grandshelt Castle. Rewards Crest of Criticality and a permanent Lasswell boost.",
    "Start The Shield of the Weak in Grandshelt. Search Grandshelt Castle and take the three chests in the far-left first-floor room. Clear Kolobos Ruins and Cavern of Swords for Charlotte's Vision and a Magicite Cryst.",
    "Check the locked Abandoned Cabin in far northern Pharm, then fly to Sian. Speak to the man by the inn for the Cabin Key and open the cabin chest for the Ancient Rod.",
    "In Sian, collect four chests and one shard, and buy resistance accessories, Phoenix Pinions, X-Potions and Remedies. Start The Admirable Apprentice from Ayaka.",
    "Fly to Mt. Reizan. Take the Resonance Stone and two shards, then beat Ignis with Water. Show the Resonance Stone to Lid afterward.",
    "Continue to Lake Ryusei and beat Alluvion with Thunder. Take the shard on the left after the fight.",
    "Forest Path: collect the Megalixir and first shard, then beat Tellus. Re-enter afterward for Chef's Knife ×2 and the second shard.",
    "Wandering Lands: take the Silver Key accessory, Elixir, and two shards, then beat Umbra with Light. Fly to Crystal Tower."
  ],
  steps: [
    { title: "Pre-Sian side quests", route: [0, 1], pickups: [0] },
    { title: "Sian & Abandoned Cabin", route: [2, 3], pickups: [1] },
    { title: "Mt. Reizan, Lake Ryusei & Forest Path", route: [4, 5, 6], pickups: [2], bosses: ["ignis-ch7", "alluvion-ch7", "tellus-ch7"] },
    { title: "Wandering Lands & Umbra", route: [7], pickups: [3], bosses: ["umbra-ch7"] },
    { title: "Optional Pharm pickup sweep", note: "Optional. Collect these with the airship any time.", pickups: [4] }
  ],
  callout: { title: "Umbra's dark energy", text: "Every hit that is not Light fills Umbra's dark energy. When it overflows he uses Seal of Conviction. Light hits do not build energy, and neither do hits while he is staggered. They do trigger a Dark Edge counter, so keep healing ready. Equip Silver Keys to halve his Dark damage." },
  pickups: [
    { group: "Pre-Sian side quests", items: [
      { id: "c7-lasswell-quest", name: "The Twin Titleholders", note: "Start at the Gaberada inn. Rewards Crest of Criticality and permanent Lasswell boost: HP +100, MP +30, Strength +30, Speed +20.", type: "quest" },
      { id: "c7-charlotte-quest", name: "The Shield of the Weak", note: "Start with Charlotte in Grandshelt. Rewards Magicite Cryst and Charlotte's Vision. In Grandshelt Castle, the far-left first-floor room has Mist Turbo Ether, Hoodwink Garb and Mist Hi-Potion ×2.", type: "quest" },
      { id: "c7-ayaka", name: "The Admirable Apprentice", note: "Start with Ayaka in Sian after the main Sian scene. Check the ley lines at Waterfall Way, Infernal Hollow and Mt. Thunderclap. Rewards Magicite Cryst.", type: "quest" }
    ]},
    { group: "Town of Sian & Abandoned Cabin", items: [
      { id: "c7-cabin-key", name: "Cabin Key", note: "Check the locked Abandoned Cabin in far northern Pharm first, then speak with the man in front of the Sian inn.", type: "key" },
      { id: "c7-ancient-rod", name: "Ancient Rod", note: "Open the Abandoned Cabin chest after getting the key. One of the twelve ancient pieces for the Chamber of Arms.", type: "gear" },
      { id: "c7-sian-loot", name: "Sian chests & gifts", note: "Phoenix Pinion ×3, Mist Turbo Ether from a chest and another from the house, Fuma Shuriken ×2, Mist Hi-Potion ×2. One Tablet Shard under the tree by the bridge.", type: "gear" },
      { id: "c7-sian-shop", name: "Sian shop upgrades", note: "Malice Breaker, Kotetsu, Kagura Longbow, Fortune's Maul, Book of the Cosmos, Shinobi's Kusarigama, Silver-Round Rifle, Silver Staff. Buy Shinobi Gear, Beast Hunter's Armor and Elegant Robe.", type: "gear" },
      { id: "c7-resist-accessories", name: "Resistance accessories & supplies", note: "Sian sells Fire, Ice, Wind, Earth, Lightning, Water, Light and Dark resistance accessories. Buy Phoenix Pinion, X-Potion, Mist X-Potion, Turbo Ether, Mist Turbo Ether, Remedy and Fuma Shuriken. A Silver Key halves Dark damage for Umbra.", type: "gear" }
    ]},
    { group: "Mt. Reizan, Lake Ryusei & Forest Path", items: [
      { id: "c7-reizan-loot", name: "Mt. Reizan loot", note: "X-Ether ×2 down the first left ladder, Magicite Cryst at the far east after the second bridge, Resonance Stone after the next south bridge, and two Tablet Shards.", type: "gear" },
      { id: "c7-lake-shard", name: "Lake Ryusei Tablet Shard", note: "On the left side after the Alluvion fight.", type: "shard" },
      { id: "c7-forest-loot", name: "Forest Path loot", note: "Megalixir up the east path from the entrance. After Tellus, re-enter for Chef's Knife ×2 and the second Tablet Shard. One shard is around the north corner before the boss.", type: "gear" }
    ]},
    { group: "Wandering Lands", items: [
      { id: "c7-wander-loot", name: "Wandering Lands loot", note: "Silver Key accessory at the first right fork, Elixir in the chest left of the last save point, two Tablet Shards: one at the first left fork, one north after the cutscene.", type: "gear" }
    ]},
    { group: "Pharm pickup sweep (optional)", items: [
      { id: "c7-pharm-sweep", name: "Pharm world-map items", note: "Use the airship to collect Mist Hi-Potion, Elixirs, Fuma Shuriken, Healing Spring ×3, Smoke Bomb ×5, Magicite Shard, Knife of Paralysis ×3, Mist X-Potion, Turbo Ether ×2, Water Scroll II, Mist X-Ether ×2 and another Mist Hi-Potion.", type: "consume" },
      { id: "c7-megalixir", name: "Megalixir outside Dragon's Maw", note: "On the small farming island at the southern tip of Pharm. You cannot land there until later; return in the post-game.", type: "consume" }
    ]}
  ],
  bosses: [
    { id: "ignis-ch7", name: "Ignis (rematch)", lvl: "47", hp: "205,000", weak: ["Water"], resist: "Halves Fire", place: "Mt. Reizan", badge: "Rematch",
      prep: "Wilhelm, Camille, Cloud, Tidus for Water physical; Terra, Squall, Shantotto for Water magic. Fire resistance if possible.",
      tips: [
        "Weak to Water, halves Fire. This is a real fight from the start; there is no barrier scene to wait for.",
        "Every hit builds fury. \"Ignis's fury has reached its apex!\" means Blistering Hellfire and Carmine Inferno are coming. Break him to end the rage.",
        "Save your strongest Water Stagger attacks for the warning, or heal and Shell up if the gauge is too high. Do not let your healer be paralyzed."
      ] },
    { id: "alluvion-ch7", name: "Alluvion (rematch)", lvl: "48", hp: "210,000", weak: ["Thunder"], resist: "Immune Water", place: "Lake Ryusei", badge: "Rematch",
      prep: "Lightning attacks from Lightning, Bartz, Cloud or Shantotto. Area attacks for Prism Cores. Water resistance.",
      tips: [
        "Use Thunder and leave Water out. She summons Prism Cores three at a time, or more below half HP.",
        "Destroy the Cores before she absorbs them. Graceful Deluge fails if none remain; if any survive, it hits much harder.",
        "She also uses Waterga, Thundaga, Graviga, Psycho Skewer and Cyclone Wave. Heal and reapply Shell between Core waves."
      ] },
    { id: "tellus-ch7", name: "Tellus (third fight)", lvl: "49", hp: "220,000", weak: ["Wind"], resist: "Halves Earth", place: "Forest Path", badge: "Rematch",
      prep: "Wind physical and magic attacks. Magic users and physical attackers both ready.",
      tips: [
        "\"Show me majestic magic!\" means use magic. \"Show me magnificent martial skill!\" means use physical attacks.",
        "The wrong type triggers a counter, even if it hits Wind. Match the call, then continue with Wind attacks between shouts.",
        "Crushing Breath is regular. Heal after each one and keep Protect up against his physical turns."
      ] },
    { id: "umbra-ch7", name: "Umbra", lvl: "50", hp: "260,000", weak: ["Light"], resist: "Halves Dark", place: "Wandering Lands", badge: "Story",
      prep: "Warrior of Light, Firion, Cecil or Noctis for Light physical; Fina's Holy. Silver Key accessories. Full healing.",
      tips: [
        "Use Light only. Every non-Light hit builds his dark energy, shown by \"Gathering dark energy...\" and \"Dark energy overflows!\". At full energy he uses Seal of Conviction.",
        "Light hits do not build energy and hits during Stagger do not either. Light hits do trigger a Dark Edge counter, so keep your healer free.",
        "Equip Silver Keys to halve Dark damage. Below about two-thirds HP he adds Meteor. Heal before it lands and avoid pushing him lower when the party is hurt.",
        "This is the same Umbra who wiped your party in Chapter 1. Your full roster, Light Visions and Dark resistance are the difference."
      ] }
  ],
  optional: [
    { name: "Adamandelion", lvl: "48", hp: "67,500", weak: "Ice", tip: "The Twin Titleholders, on an island near Olderion. It raises defenses with Mighty Guard and Carapace. Use Ice and bring Dispel if progress stalls." },
    { name: "Former Knights & Magitek Weapon", lvl: "40", hp: "16,500 each / 18,700", weak: "Knights: Fire, Light · Weapon: Thunder", tip: "The Shield of the Weak at Kolobos Ruins. Kill the two Former Knights first, then the Magitek Weapon. Star Pendant helps against Poison Gas." },
    { name: "Magitek Weapon (Cavern of Swords)", lvl: "45", hp: "60,000", weak: "Thunder, Water", tip: "At the end of the trail to Mother. Star Pendants block Poison Gas. Water or Thunder attacks both work." },
    { name: "Ashasaur", lvl: "47", hp: "67,500", weak: "Fire, Light", tip: "The Admirable Apprentice in Infernal Hollow. Halves Earth. Keep HP high for Death Claw." }
  ]
}]);
