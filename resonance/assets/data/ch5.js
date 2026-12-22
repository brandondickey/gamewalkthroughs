window.FFR_CHAPTERS = (window.FFR_CHAPTERS || []).concat([{
  n: 5, roman: "V", id: "scars-of-time", title: "Scars of Time",
  region: "Mysidia & the skies", levels: "Lv 32–39", shards: 17, party: "Sakura joins · Archwitch Fina rejoins · Visions: Camille, Wilhelm, Aileen, Victoria, Vaan, Bartz, Lightning · Espers: Ifrit, Shiva",
  intro: "The longest chapter. The airship opens the whole world, so the main route shares space with side quests, Espers and cave masters. Prioritize Forger of Wills and the three quests that add Visions. In Mysidia, clear all five Monster Tomes before you look for the Forbidden Text Wing.",
  route: [
    "Board the airship. Buy the Vibroblade, Great Mace, Codex Asura, A-Type Sniper R and a Brigandine before leaving Zoldaad airspace.",
    "Optional quests from Zoldaad: The Call from Beyond (Phantom Train), O General! My General!, and Rogue Rebel (password Wild Rose).",
    "Fly to Quarry Cave for an Ancient Accessory, then beat Ifrit in the Infernal Hollow when you are ready. Shiva waits on the island southwest of Mysidia.",
    "Fly to Sunioo for upgrades. On the way, Slagworm ambushes you. Buy Hyosetsumaru, Nightbreaker, Codex Pestis, Firefly and Mythril Rod.",
    "Find Mysidia by flying south from Sanctum of Tidus and scanning with the radar. Do all three Mog Tag rounds, then clear the city's chests and shards.",
    "Clear Nameless Ruins: Iron Giant, Liquid Flame, then Tellus. Re-enter afterward for the statue-puzzle chests and two shards.",
    "Arcane Library: defeat five Monster Tomes, go to the Forbidden Text Wing, then beat Byblos.",
    "Fina's Psyche and Tower of Mysidia: collect the shards, return to the psyche for the new path, beat Malboro and Archwitch Fina.",
    "Return to the Tower for the Tellus rematch. Answer his calls for magic or martial skill with the matching attack type.",
    "Collect optional Visions (Vaan, Bartz, Lightning), finish Nichol's Duty and Beyond the Blue, then fly to Gronoa."
  ],
  steps: [
    { title: "Airship & start of the chapter", route: [0], pickups: [0], choices: ["jake"] },
    { title: "Zoldaad, old regions & Espers", route: [1, 2], pickups: [1] },
    { title: "Sunioo & Slagworm", route: [3], pickups: [2], bosses: ["slagworm"], choices: ["sakura"], choicePos: "end" },
    { title: "Mysidia, the Magiapolis", route: [4], pickups: [3] },
    { title: "Nameless Ruins", route: [5], pickups: [4], bosses: ["iron-giant", "liquid-flame", "tellus-ch5"] },
    { title: "Arcane Library & Fina's Psyche", route: [6, 7], pickups: [5], bosses: ["byblos", "malboro", "archwitch-fina"] },
    { title: "Tower of Mysidia & side quests", route: [8, 9], pickups: [6], bosses: ["tellus-rematch"] }
  ],
  callout: { title: "Nameless Ruins statue order", text: "Examine the locked chest beside the entrance statue before starting the dungeon. After clearing it, return and touch the Statue of a Broken Sword, then the Statue of a Withered Horse, then the Statue of Darkness Sealed. The chest opens with Tyr's Armor; a Tablet Shard sits by the broken pillar beside it." },
  pickups: [
    { group: "Airship shop", items: [
      { id: "c5-airship-shop", name: "Airship upgrades", note: "Vibroblade for Lasswell, Great Mace for Lid, Codex Asura for Nichol, A-Type Sniper R for Jake, and a Brigandine for light armor. Also buy Monk's Prayer Beads, Calm Armlets, Headbands, Safety Bits, Star Pendants and Silver-Rimmed Glasses as needed.", type: "gear" },
      { id: "c5-forger", name: "Forger of Wills: Aileen", note: "Find Aileen in Dilmagia. Answers: \"It's a tool of harm.\" / \"…way to rebel against troubling times.\" / \"…the weapons that suit each of us well.\" Rewards Magicite and Aileen's Vision.", type: "quest" }
    ]},
    { group: "Zoldaad & old regions", items: [
      { id: "c5-camille", name: "The Call from Beyond: Camille", note: "Start in Zoldaad Residential District. On the phantom train answer General Wilhelm's men, Exposing Lazarov, and The remorse of the soldiers. Beat Phantom Train True Form for Magicite and Camille's Vision.", type: "quest" },
      { id: "c5-wilhelm", name: "O General! My General!: Wilhelm", note: "Start with Ozetta in Castle Plaza after Camille joins. Check both camps and the Weapons Factory journal. Rewards Magicite Cryst and Wilhelm's Vision. Pick up the Ether Plate by the southern cave camp.", type: "quest" },
      { id: "c5-rogue-rebel", name: "Rogue Rebel: Rose Circlet", note: "Start with Simon in the Rebel Hideout. Check all six manholes, then tell the robed merchant in the Commercial District \"Wild Rose\". Rewards Magicite and Rose Circlet.", type: "quest" },
      { id: "c5-quarry", name: "Quarry Cave: Ancient Accessory", note: "Chest at the far end of the lava cave, southeast of Zoldaad's capital on a small rock island.", type: "gear" },
      { id: "c5-ifrit", name: "Ifrit Esper", note: "Infernal Hollow, in the volcano north of the hot springs. Lv 33, 96,000 HP, weak to Water, immune to Fire. Phoenix Pinion ×2 and Mist X-Potion are on the nearby island.", type: "vision" },
      { id: "c5-shiva", name: "Shiva Esper", note: "Ice cyclone on the island with Jotunn Cave, southwest of Mysidia. Lv 35, 115,000 HP, weak to Fire, absorbs Ice. Pick up the Catastrophe east of the island and Scar Orb west of the cyclone.", type: "vision" }
    ]},
    { group: "Village of Sunioo", items: [
      { id: "c5-sunioo-loot", name: "Sunioo chests", note: "Arcane Coat through the tree gap northeast; Resonate Staff inside the east igloo; Phoenix Pinion ×2 by the inn fireplace; Water Scroll II ×2 in the inn; Fuma Shuriken ×2 on the ice northwest.", type: "gear" },
      { id: "c5-sunioo-shards", name: "Sunioo Tablet Shards ×2", note: "In front of you at the entrance, and right of the snowman by the east igloo.", type: "shard" },
      { id: "c5-sunioo-shop", name: "Sunioo upgrades", note: "Hyosetsumaru for Lasswell, Nightbreaker for Lid, Codex Pestis for Nichol, Firefly for Jake, Mythril Rod for Sakura, and one Golden Armor. Pick up three Phoenix Pinions on the way into town.", type: "gear" }
    ]},
    { group: "Mysidia, the Magiapolis", items: [
      { id: "c5-mog-tag", name: "Mog Tag rewards", note: "Catch all three moogles three times. Rewards Mist X-Potion, Magicite, and Magicite Cryst.", type: "quest" },
      { id: "c5-mysidia-loot", name: "Mysidia chests", note: "Thunder God's Earrings in Sakura's house, Knife of Silence ×3 by the steps, Seraphim Bow behind the building west of the teleporter, Knight's Sword atop the Potion Factory, Healing Spring ×2 in the factory.", type: "gear" },
      { id: "c5-mysidia-shards", name: "Mysidia Tablet Shards ×3", note: "Behind the person down the stairs near the entrance; left of the boxes outside the weapon shop; immediately right after the teleporter by the tree.", type: "shard" },
      { id: "c5-mysidia-shop", name: "Mysidia shop upgrades", note: "Mythril Armor for heavy armor, Sorcerer's Habit for Sakura, Safety Bit for Archwitch Fina, Tiara of Frost for Shiva. Buy Hi-Potions, X-Potions and Phoenix Downs.", type: "gear" }
    ]},
    { group: "Nameless Ruins", items: [
      { id: "c5-ruins-loot", name: "Nameless Ruins treasure run", note: "After clearing the dungeon: Impact Wand, Magicite, Healing Spring ×3, Magi-Blaster, and Tyr's Armor from the statue chest.", type: "gear" },
      { id: "c5-ruins-shards", name: "Nameless Ruins Tablet Shards ×2", note: "By the broken pillar left of the Tyr's Armor chest, and on the stairs right of the Magicite chest southwest of the second save point.", type: "shard" },
      { id: "c5-victoria", name: "Victoria Revivified", note: "Start in Mysidia after Sunioo. Defeat three Black Lizards on the island near Mysidia, grab Anti-Magic Studs on the far west, then disperse the powder in Mysidia. Rewards Magicite and Victoria's Vision.", type: "quest" }
    ]},
    { group: "Arcane Library & Fina's Psyche", items: [
      { id: "c5-library-loot", name: "Arcane Library chests", note: "Mist Potion ×3, Mist Ether ×3, Knife of Blind ×2, Genmato, and Book of Strength. Use an Azure Pot with a Mist Turbo Ether on the first floor.", type: "gear" },
      { id: "c5-library-shards", name: "Arcane Library Tablet Shards ×2", note: "Immediately left of the entrance past the first desks, and at the far left end up the ladder in the Forbidden Text Wing.", type: "shard" },
      { id: "c5-psyche-loot", name: "Fina's Psyche chests", note: "Mist Hi-Potion ×2 in the middle tent on the first visit. On the second visit: Barrel Blazer in the northwest corner of Umbra's camp and Lunar Whip at the southern dead end.", type: "gear" },
      { id: "c5-psyche-shards", name: "Fina's Psyche Tablet Shards ×4", note: "Left of the gate, top right of the first tent, end of the forest after finding Fina, and bottom right of Umbra's camp on the second visit.", type: "shard" }
    ]},
    { group: "Tower of Mysidia & side quests", items: [
      { id: "c5-tower-loot", name: "Tower of Mysidia chests", note: "Smelling Salts ×3, Magicite, Bullseye Mace, Guarding Gown. Three of the four Tablet Shards are outside or along the climb; check the snow before the elevator.", type: "gear" },
      { id: "c5-tower-shards", name: "Tower Tablet Shards ×4", note: "Past the giant crystal; before the third stairs; outside between the two hidden chests; in the snow before the elevator.", type: "shard" },
      { id: "c5-nichol-duty", name: "Nichol's Duty", note: "Start in Olderion. Track the merchant and sahagin to Cave of Waters, then return to Lake Dorr. Rewards Enchanted Ring and permanent Nichol boost: HP +100, MP +30, Magic +30, Speed +20. Also unlocks Leviathan as an Esper.", type: "quest" },
      { id: "c5-beyond-blue", name: "Beyond the Blue", note: "Start from the Dilmagia shipyard. Find blueprints at Mobliz Shipyard, then beat Typhon Lv 35, 75,000 HP, weak to Ice. Rewards Chocobo Nitro and permanent Lid boost: HP +100, MP +30, Strength +25, Magic +25.", type: "quest" }
    ]}
  ],
  bosses: [
    { id: "slagworm", name: "Slagworm", lvl: "33", hp: "90,000", weak: ["Wind"], resist: "Immune Earth", place: "Field on the way to Sunioo", badge: "Story ambush",
      prep: "Jake's Aero, Y'shtola, Wind Scrolls, two healers or one healer plus items.",
      tips: [
        "Use Wind and leave Earth at home; Earth is immune. Jake's Aero and Y'shtola's Wind magic are reliable here.",
        "Swallow removes a party member from the fight. Hit Slagworm with Wind three times and it regurgitates them.",
        "It never swallows Nichol, but it can take your only healer. Keep a second healer or plenty of healing items ready."
      ] },
    { id: "iron-giant", name: "Iron Giant", lvl: "34", hp: "85,000", weak: ["Thunder"], resist: "No resistances", place: "Nameless Ruins", badge: "Dungeon guardian",
      prep: "Lightning attacks, Calm Armlet, Headband, Jeweled Ring, Protect.",
      tips: [
        "Use Lightning attacks from Lightning, Bartz or Cloud. Keep Protect on the party.",
        "It casts Berserk on your party and Bravery on itself. Calm Armlet blocks Berserk.",
        "Its slashes inflict Sleep and Paralysis. Headband blocks Sleep, Jeweled Ring blocks Paralysis."
      ] },
    { id: "liquid-flame", name: "Liquid Flame", lvl: "34", hp: "78,000", weak: ["Ice", "Water"], resist: "Absorbs Fire; casts Reflect", place: "Nameless Ruins", badge: "Dungeon guardian",
      prep: "Water or Ice physical attacks from Wilhelm, Camille, Cloud, Aileen or Lightning. Calm Armlet.",
      tips: [
        "Use Water or Ice physical attacks. It absorbs Fire, and Reflect bounces your spells back, so stick to weapon skills after it casts Reflect.",
        "Calm Armlet blocks the Berserk it puts on your party.",
        "Below 60% HP it adds Burn to Ashes to Scorch and Fira. Keep HP high or break it before that turn."
      ] },
    { id: "tellus-ch5", name: "Tellus", lvl: "39", hp: "135,000", weak: ["Wind"], resist: "Halves Earth", place: "Nameless Ruins", badge: "Story",
      prep: "Bartz, Clive or Onion Knight for Wind physical attacks; Y'shtola for Wind magic. Full healing.",
      tips: [
        "Hit Wind and avoid Earth, which is halved. Crushing Breath comes every fourth turn; heal the party after each one.",
        "He raises his defense with Protect and Guarding Smite, and casts Stonega. Break him after the buffs if you can.",
        "Below 60% HP he adds Bonebreaker and Deprotect. Reapply Protect or heal through the extra physical damage."
      ] },
    { id: "byblos", name: "Byblos", lvl: "36", hp: "95,000", weak: ["Fire", "Dark"], resist: "No resistances", place: "Arcane Library", badge: "Story",
      prep: "Clive, Squall or Vaan for Fire, Cecil for Dark Blade, Victoria for Dark magic. Calm Armlet.",
      tips: [
        "Hit Fire or Dark. Calm Armlet blocks the Confuse it puts on your party.",
        "It mixes Drain, Darkra, Cyclone and Stonera, and casts Protect on itself. Dispel helps, but damage is still fine.",
        "Below 30% HP \"Byblos rages!\" appears and it adds Burn to Ashes plus heavier physical hits. Break it to end the rage."
      ] },
    { id: "malboro", name: "Malboro", lvl: "35", hp: "35,100", weak: ["Fire"], resist: "No resistances", place: "Fina's Psyche, second visit", badge: "Story",
      prep: "Fire attacks, Calm Armlets for everyone, Esuna or Remedy.",
      tips: [
        "Bad Breath hits the whole party with Poison, Blind, Silence and Confuse. Equip Calm Armlets and bring Esuna or a Remedy.",
        "Use Fire from Clive, Squall, Vaan or Terra. It uses Bad Breath more often as the fight continues, so break it early and often."
      ] },
    { id: "archwitch-fina", name: "Archwitch Fina", lvl: "38", hp: "100,000", weak: ["Water", "Light"], resist: "Halves Dark", place: "Battlefield, Fina's Psyche", badge: "Story",
      prep: "Water/Light attackers, Safety Bit, Monk's Prayer Beads, full healing.",
      tips: [
        "Use Water or Light. Wilhelm, Camille, Cloud or Tidus give Water physical attacks; Terra, Squall or Shantotto give Water magic; Cecil gives Light. Dark is halved.",
        "Equip a Safety Bit to block Death, and Monk's Prayer Beads for the Charm from Allure.",
        "Dystopia hits the whole party every fourth turn. Heal after each one; do not wait for the next turn.",
        "Below 60% HP she gains Darkga, Flare, Doom, Witching Hour and Paradise Lost. Keep HP high before pushing her under that threshold."
      ] },
    { id: "tellus-rematch", name: "Tellus (rematch)", lvl: "39", hp: "135,000", weak: ["Wind"], resist: "Halves Earth", place: "Tower of Mysidia", badge: "Rematch",
      prep: "Wind attacks of both kinds: physical and magic. Strong single-target damage.",
      tips: [
        "When he shouts \"Show me majestic magic!\", hit him with magic. When he shouts \"Show me magnificent martial skill!\", use physical attacks.",
        "The wrong type triggers a counter. Match the call, then continue with Wind attacks between shouts.",
        "Crushing Breath is still regular, so heal the party between those turns. The rest of the fight is the same as Nameless Ruins."
      ] }
  ],
  optional: [
    { name: "Phantom Train True Form", lvl: "32", hp: "24,000", weak: "Ice, Light", tip: "The Call from Beyond. Below 65% HP it adds Doom, Cyclone and Graviga. Bring a Remedy and Ice/Light attacks." },
    { name: "Ifrit", lvl: "33", hp: "96,000", weak: "Water", tip: "Infernal Hollow. Use Water on every hit; non-Water hits during Fury trigger Fira Barrage. Break him to calm him." },
    { name: "Typhon", lvl: "35", hp: "75,000", weak: "Ice", tip: "Beyond the Blue. Every fourth turn Snort removes one party member. Kill it before that turn or make sure four people are not required." },
    { name: "Shiva", lvl: "35", hp: "115,000", weak: "Fire", tip: "Island with Jotunn Cave. Kill her Elementals with Fire before they explode. Calm Armlets block Confuse, Headbands block Sleep." },
    { name: "Jotunn", lvl: "42", hp: "240,000", weak: "Fire, Dark", tip: "Jotunn Cave. Avoid removing more than 18% of its gauge at once or it counters with Revenge Blast. Tiara of Frost softens Blizzaga." },
    { name: "Salome", lvl: "39", hp: "200,000", weak: "Wind", tip: "Salome Cave, northeast of Sanctum of Lightning. Monk's Prayer Beads block Charm, Star Pendant blocks Poison. Most attacks are single-target." },
    { name: "Malboro Varietas", lvl: "45", hp: "270,000", weak: "Fire", tip: "Cave on the right island north of Lake Dorr. It opens with Bad Breath. Wear Calm Armlets and Star Pendants, and bring Esuna." }
  ]
}]);
