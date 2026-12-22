window.FFR_CHAPTERS = (window.FFR_CHAPTERS || []).concat([{
  n: 6, roman: "VI", id: "tranquility", title: "Tranquility",
  region: "Gronoa", levels: "Lv 38–46", shards: 13, party: "Full roster of 8 · Visions: Odin quest · Espers: Odin",
  intro: "Gronoa starts with side quests that permanently raise your party, then sends you through a key-card ruin, a miasma bog and two shrines. Sanctissimus is a gauntlet of six set fights, followed by a one-on-one Lasswell duel and Gelidus. Prepare both physical and magical damage, plus Sleep and Paralysis protection.",
  route: [
    "Before the main quest, do Shimmering Reflections (Fina), Last Respite (Archwitch Fina), Token Legacy (Jake), and Errand's End.",
    "Clear the Fledgling League at the Colosseum for an Adamantite and the Gaia Hammer. Use the hammer on the boulder east of Siren's Tower to unlock Titan.",
    "Fly to Gronoa. In Gaberada, collect the Magi-tenna from the hidden man under the stairs, then install it on the airship with Lid.",
    "Research Center Ruins: pick up the Level 1 card, power the teleporter, get Level 2, then Level 3, and take the White Jade Stone.",
    "Use the radar for Ancient Garment west of the airship landing and an Adamantite north of Olderion. Return to the elder, then have Fina learn Holy.",
    "Use Holy to clear the miasma bog. Climb Rugged Mountain Path, beat Lux, then stay at Duggle.",
    "Clear western Gronoa for Mechabo Unleashed. Enter Gronoa Shrine, beat Elfdrit, then fast travel to turn in the quest and cash in shards.",
    "Sanctissimus Shrine: read each tablet, then beat Archaeoaevis, Dad Bomb, Test Rider, Yakhanati, two Arch Gargoyles and Dragon.",
    "Take the chests and tablet, then duel Lasswell with Rain twice, then beat Gelidus with Fire. Afterward, start Iron Splitter at Bladerain Stele.",
    "Optional: beat Odin's Shadow in western Gronoa for Odin. Fly into the tornado at Pharm and beat Aether with Ice to end the chapter."
  ],
  steps: [
    { title: "Side quests before Gronoa", route: [0, 1], pickups: [0] },
    { title: "Gaberada & Research Center Ruins", route: [2, 3, 4], pickups: [1], choices: ["afina"] },
    { title: "Rugged Mountain Path, Duggle & Lux", route: [5], pickups: [2], bosses: ["lux"] },
    { title: "Gronoa wilds, shrine & Elfdrit", route: [6], pickups: [3], bosses: ["elfdrit"] },
    { title: "Sanctissimus Shrine trials & Gelidus", route: [7, 8], pickups: [4], bosses: ["archaeoaevis", "dad-bomb", "test-rider", "yakhanati", "arch-gargoyles", "dragon", "lasswell", "gelidus"] },
    { title: "Pharm, inside the tornado & Aether", route: [9], bosses: ["aether-ch6"] }
  ],
  callout: { title: "Sanctissimus Shrine checklist", text: "Carry both physical and magical attacks for Yakhanati and Tellus-style mechanics, Fire for Dad Bomb, Lightning for the Dragon, Wind for Archaeoaevis and the Gargoyles, and Earth/Light for Test Rider. Equip Headband against Sleep, Jeweled Ring against Paralysis, and keep Rain healthy for the solo Lasswell bouts. Most trials have no nearby save point." },
  pickups: [
    { group: "Side quests before Gronoa", items: [
      { id: "c6-fina-quest", name: "Shimmering Reflections", note: "Start with Fina in Mysidia. Rewards Blessed Pendant and permanent Fina boost: HP +100, MP +30, Spirit +30, Magic +20.", type: "quest" },
      { id: "c6-afina-quest", name: "Last Respite", note: "Start with Archwitch Fina in Grandshelt. Rewards Moonlight Ring and permanent boost: HP +100, MP +30, Magic +30, Strength +20. Pick up the Tablet Shard on the far left path toward the Colosseum.", type: "quest" },
      { id: "c6-jake-quest", name: "Token Legacy", note: "Rest at any inn with Jake in the party after chapter 5 begins. Rewards Trick Coin and permanent Jake boost: HP +100, MP +30, Strength +30, Stamina +20.", type: "quest" },
      { id: "c6-errand", name: "Errand's End", note: "Unlocked by Token Legacy from a wanted poster in Zoldaad. Rewards Magicite.", type: "quest" },
      { id: "c6-adamantite", name: "Colosseum: Fledgling & Brawler rewards", note: "Fledgling: Magicite Shard ×2, Adamantite, Ancient Greatsword, Gaia Hammer. Brawler (around Lv 50): Magicite ×2, Adamantite ×2, Ancient Cuirass. The Gaia Hammer frees Titan.", type: "gear" },
      { id: "c6-forge", name: "Aileen's forged weapons", note: "Each Adamantite gives one party member a strong weapon. Early Adamantite sources: Fledgling League, Brawler League, Rugged Mountain Path chest, radar treasure north of Olderion.", type: "gear" }
    ]},
    { group: "Gaberada & Research Center Ruins", items: [
      { id: "c6-magitenna", name: "Magi-tenna", note: "From the hidden man under the stairs in Gaberada. Install it with Lid on the airship to use the radar for hidden treasure.", type: "key" },
      { id: "c6-gaberada-loot", name: "Gaberada chests & shard", note: "Phoenix Pinion, Fuma Shuriken ×3, Remedy, and one Tablet Shard right of the main quest building.", type: "gear" },
      { id: "c6-research", name: "Research Center key items", note: "Three Lab Key Cards, Arcane Long Rifle, Fortress Gear, and a Magicite. There are six chests and three Tablet Shards in total. Route: Level 1 → consoles and teleporter → Level 2 → Level 3 → White Jade Stone.", type: "key" },
      { id: "c6-radar", name: "First radar treasures", note: "Ancient Garment west of the Gronoa landing site, and Adamantite slightly north of Olderion.", type: "gear" },
      { id: "c6-shop-resist", name: "Resistance accessories & upgrades", note: "Gaberada stock: Blood Sword, Rasetsu, Fujin's Bow, Scorpion Tail, Tome of Grace, Kokytos, Vajra Staff. Carry Headband, Jeweled Ring, Calm Armlet, Safety Bit, Tiara of Frost and Fire Sprite Earrings.", type: "gear" }
    ]},
    { group: "Rugged Mountain Path & Duggle", items: [
      { id: "c6-rugged-loot", name: "Rugged Mountain Path loot", note: "Kumobashiri in the side path, Adamantite in the open area, Flame Scroll II hidden above the second save point, and two Tablet Shards.", type: "gear" },
      { id: "c6-duggle-loot", name: "Duggle chests & shard", note: "Fuma Shuriken ×2 left of the bridge, X-Potion ×2 down the path left of the shops, one Tablet Shard right of the shops.", type: "gear" },
      { id: "c6-duggle-shop", name: "Duggle shop upgrades", note: "Star Shatterer for Lid, Book of the Stars for Nichol, Quicksilver for Jake, Unyielding Staff for Sakura (unless Aileen already made their weapons). Buy Gladiator's Armor, Xibalba Coat and Feather Robes.", type: "gear" }
    ]},
    { group: "Gronoa wilds & shrine", items: [
      { id: "c6-miasma-loot", name: "Miasma bog & western Gronoa loot", note: "Brigand's Gloves north of the cleared bog, Knife of Sleep ×2 by the cave, Earth Scroll II ×2 northeast of Duggle, Shadowstep Garb south of Necromonarch Cave, Mist X-Potion and Mist X-Ether on the lower paths.", type: "gear" },
      { id: "c6-gronoa-shrine", name: "Gronoa Shrine loot", note: "Mist X-Ether, Magicite Cryst, Rod of Focus, Hermes Sandals, and three Tablet Shards.", type: "gear" },
      { id: "c6-shrine-route", name: "Gronoa Shrine route", note: "Right at the entrance for Mist X-Ether; dead end left for Magicite Cryst; ladder on the right side for Rod of Focus; far south for Hermes Sandals, then the elevator to Elfdrit.", type: "key" }
    ]},
    { group: "Sanctissimus Shrine & Bladerain", items: [
      { id: "c6-trials-loot", name: "Sanctissimus chests & shards", note: "Whip of Affliction in the room after Test Rider; Hero's Blade hidden on the second-to-last floor at the far left. One Tablet Shard past the Violet Pot before Yakhanati, one along the elevators after Dragon.", type: "gear" },
      { id: "c6-violet-pot", name: "Violet Pot", note: "After Test Rider, give the Violet Pot an X-Ether. Climb the ladder above it for the first Tablet Shard.", type: "key" },
      { id: "c6-bladerain", name: "Bladerain Stele pickups & Odin", note: "Remedy south of Research Center Ruins, X-Potion at the top far left, Wind Scroll II ×2 at the far right. Start Iron Splitter. Beat Odin's Shadow (Lv 45, 175,000 HP, weak to Lightning) for Magicite Cryst and the Odin summon.", type: "quest" }
    ]}
  ],
  bosses: [
    { id: "lux", name: "Lux", lvl: "41", hp: "125,000", weak: ["Dark"], resist: "Halves Light", place: "Rugged Mountain Path", badge: "Story",
      prep: "Cecil's Dark Blade, Victoria or Shantotto for Dark magic. Physical attacks while Reflect is up. Ailment recovery.",
      tips: [
        "Hit Dark and leave Light at home. Cecil's Dark Blade is the simplest physical option; Victoria and Shantotto give Dark magic.",
        "Lux stacks Protect, Shell, Bravery, Faith, Haste and Reflect. While Reflect is up, use physical attacks, not spells.",
        "Negation wipes your buffs, so reapply them after it. Watch for Luminant Purifier and Dawn of Judgment and heal between them.",
        "He can blind and silence; bring Eye Drops or a Remedy if your damage or healer depends on spells."
      ] },
    { id: "elfdrit", name: "Elfdrit", lvl: "42", hp: "120,000", weak: ["Fire", "Light"], resist: "Halves Dark", place: "Gronoa Shrine", badge: "Story",
      prep: "Fire or Light attacks, Headband, Jeweled Ring, strong burst damage for Recuperate.",
      tips: [
        "Use Fire or Light; Dark is halved. Headband blocks Sleep Gas, Jeweled Ring blocks Paralysis Slash.",
        "Below 60% HP he heals himself with Recuperate and adds Venom Breath, Graviga and Darkga. Save your Stagger burst for below 60% so Recuperate does not undo your work.",
        "Poison from Venom Breath can wear down your healer. Carry Antidote Herbs and heal before pushing him lower."
      ] },
    { id: "archaeoaevis", name: "Archaeoaevis", lvl: "40", hp: "130,000", weak: ["Wind"], resist: "Barrier Shift changes it", place: "Sanctissimus Shrine, trial 1", badge: "Trial 1",
      prep: "Wind attacks plus a second element. Check its current weakness after Barrier Shift.",
      tips: [
        "Wind is its starting weakness, but Barrier Shift changes its resistances during the fight.",
        "If Wind stops landing hard, check Libra or the target display and switch elements instead of repeating the same attack.",
        "Below half HP it adds Thwack and Rabid Claw to Stonera and Stonega. Break it before the physical burst."
      ] },
    { id: "dad-bomb", name: "Dad Bomb", lvl: "40", hp: "140,000", weak: ["Fire"], resist: "Halves Ice", place: "Sanctissimus Shrine, trial 2", badge: "Trial 2",
      prep: "Fire attacks, full party HP, a finisher for the final anger stage.",
      tips: [
        "It builds anger as you hit it. Watch for \"Dad Bomb is internalizing his anger...\" and \"further internalizing anger\".",
        "At \"Dad Bomb has had enough!\" it Explodes. Heal everyone to full by then, or keep a Stagger ready to cancel it.",
        "Below 60% HP it adds Absolute Zero, Fist of Fury and Thwack. Do not leave it at low HP with your party weakened."
      ] },
    { id: "test-rider", name: "Test Rider", lvl: "40", hp: "150,000", weak: ["Earth", "Light"], resist: "No resistances", place: "Sanctissimus Shrine, trial 3", badge: "Trial 3",
      prep: "Earth or Light attacks, Remedy or Esuna, enough damage to outpace Curaga.",
      tips: [
        "It weakens the party with Deprotect, Debrave, Silence and Gravity, and heals itself with Curaga. Remedy cures Silence.",
        "Use Wilhelm, Camille, Aileen or Bartz for Earth physical attacks, or Cecil for Light.",
        "Keep one character on healing and reapply buffs after Deprotect/DeBrave. Break it before Golden Lance if you can."
      ] },
    { id: "yakhanati", name: "Yakhanati", lvl: "40", hp: "145,000", weak: ["Wind", "Dark"], resist: "Alternates physical/magic protection", place: "Sanctissimus Shrine, trial 4", badge: "Trial 4",
      prep: "Both physical and magic Wind/Dark attacks. Jeweled Ring, Headband.",
      tips: [
        "It alternates protection against physical and magic attacks. When one type stops working, switch to the other.",
        "Use Wind or Dark: Bartz, Clive or Onion Knight for Wind, or Cecil, Victoria or Shantotto for Dark.",
        "Jeweled Ring blocks Paralysis Fang and Headband blocks Sleep Slash. It powers up with Assaulting and Magic Warcry, so heal after those turns."
      ] },
    { id: "arch-gargoyles", name: "Arch Gargoyles ×2", lvl: "40", hp: "55,000 each", weak: ["Wind", "Light"], resist: "No resistances", place: "Sanctissimus Shrine, trial 5", badge: "Trial 5",
      prep: "Area Wind or Light attacks. Save a finisher for the second Gargoyle.",
      tips: [
        "Each Gargoyle can revive the other. Lower both evenly and kill them close together.",
        "Area Wind or Light attacks hit both and help line up the finish.",
        "If one is dead and the other is still above half HP, expect a revive. Do not spend your Limit Bursts until both are low."
      ] },
    { id: "dragon", name: "Dragon", lvl: "42", hp: "175,000", weak: ["Thunder"], resist: "No resistances", place: "Sanctissimus Shrine, trial 6", badge: "Trial 6",
      prep: "Lightning attacks, Protect/Shell, full HP and a healer ready before the countdown ends.",
      tips: [
        "A countdown from 4 to 1 appears over its turns and ends in a huge breath attack. Heal and raise defenses before it reaches zero.",
        "Use Lightning from Lightning, Bartz or Cloud. Break it before the countdown ends if possible.",
        "It also uses Blaze, Scorch and Blizzaga. After the countdown passes, heal again before starting the next damage push."
      ] },
    { id: "lasswell", name: "Lasswell (two duels)", lvl: "43", hp: "5,000 → 30,000", weak: ["None"], resist: "Solo Rain fights", place: "Sanctissimus Shrine", badge: "Solo duel",
      prep: "Rain only. Full HP/MP, potions, Fire attacks, and a Limit Burst for the second bout.",
      tips: [
        "Both bouts are Rain alone. In the first, Lasswell holds back and uses plain attacks and Blizzara. Beat him to advance.",
        "In the second bout, Lasswell opens with Hastega and Blizzaga and uses Absolving Hailstorm as his big attack.",
        "Keep Rain above half HP before each enemy turn in the second bout. Use Rain's Fire skills and Limit Burst rather than saving them.",
        "Stagger is locked at 9,999 gauge, so this is a straight damage and healing check, not a break puzzle."
      ] },
    { id: "gelidus", name: "Gelidus", lvl: "43", hp: "200,000", weak: ["Fire"], resist: "Halves Ice", place: "Sanctissimus Shrine", badge: "Story",
      prep: "Fire attackers, Tiara of Frost, Protect, Shell, deprotection recovery.",
      tips: [
        "Use Fire physical attacks from Clive, Squall or Vaan, or Fire magic from Terra. Ice is halved.",
        "Tiara of Frost reduces Blizzaga and Absolute Zero. Keep Protect up against Clobber, Swing Weapon and Bonebreaker.",
        "Below 60% HP he adds Stormbound Smite, Glint of Verglas, Slowga and Deprotega, and buffs himself with Mighty Aura. Heal and reapply Protect before pushing him lower.",
        "If Deprotega hits the whole party, he changes behavior and hits harder physically. Defend or heal through that turn instead of committing to a long attack."
      ] },
    { id: "aether-ch6", name: "Aether", lvl: "46", hp: "200,000", weak: ["Ice"], resist: "Immune Wind", place: "Pharm, inside the tornado", badge: "Chapter finale",
      prep: "Aileen, Lightning or Tronn for Ice attacks. Area attacks for his minion and guardian.",
      tips: [
        "Use Ice and leave Wind out; Wind is immune. Aileen, Lightning and Tronn provide Ice attacks.",
        "He calls a minion, and later a guardian, to fight beside him. Clear them before they pile up.",
        "Heavenly Wind is his big party-wide attack. Heal before it lands and keep a Stagger ready for his summons."
      ] }
  ],
  optional: [
    { name: "Odin's Shadow", lvl: "45", hp: "175,000", weak: "Thunder", tip: "Iron Splitter, western Gronoa. Equip Safety Bits when he readies his stance. Break him early; Zantetsuken can KO through normal defense." }
  ]
}]);
