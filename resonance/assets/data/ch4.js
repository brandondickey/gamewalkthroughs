window.FFR_CHAPTERS = (window.FFR_CHAPTERS || []).concat([{
  n: 4, roman: "IV", id: "banner-oath", title: "Banner Oath",
  region: "Zoldaad Empire", levels: "Lv 25–30", shards: 15, party: "Jake joins · Visions: Shantotto, Cecil, Y'shtola",
  intro: "Zoldaad is a long infiltration chapter: railway, imperial capital, rebel hideout, Weapons Factory and castle dungeon. Three bridge puzzles in the factory hide a Magicite and good armor. The real Ignis fight is weak to Water, not Ice; the first two meetings are unwinnable story scenes.",
  route: [
    "From Mozul Station, board the train and follow the escape sequence through the carriages.",
    "Hug the southern mountains east to the Sanctum of Shantotto. Take Fire Sprite Earrings and Hi-Potion ×2 on the way.",
    "Enter Zoldaad, the Imperial Capital. Shop in the Slums, not the overpriced Commercial District. Collect the three shards and visit the inn.",
    "Underground Tunnel: collect two shards and four chests, including Magicite Shard from the Crimson Pot. Enter the Rebel Hideout.",
    "Rebel Hideout: shop for the Iron Hammer, Adept's Grimoire and Rose Jacket. Gather loot and shards, then meet Jake.",
    "Walk the Capital Station area for a shard. Visit Sanctum of Cecil, then optionally clear Gogmagog Cave and Pyroviper Cave.",
    "Weapons Factory: solve all three bridge puzzles. The first two Ignis meetings are scripted losses; beat the third with Water and Fire resistance.",
    "Return to the hideout for the Lasswell scene. Re-enter the Underground Tunnel to reach the castle Dungeon.",
    "Dungeon: defeat the guard with the Dungeon Key, rescue prisoners, then enter Zoldaad Castle. Beat the Emperor, then Lazarov aboard the Enterprise."
  ],
  steps: [
    { title: "Road to the capital", route: [0, 1], pickups: [0] },
    { title: "Zoldaad, the Imperial Capital", route: [2], pickups: [1] },
    { title: "Underground Tunnel & Rebel Hideout", route: [3, 4], pickups: [2] },
    { title: "Capital Station & optional caves", route: [5], pickups: [3] },
    { title: "Weapons Factory & Ignis", route: [6], pickups: [4], bosses: ["ignis-ch4"] },
    { title: "Rebel Hideout: Lasswell's choice", route: [7], choices: ["lasswell"] },
    { title: "Castle Dungeon, Zoldaad Castle & the Enterprise", route: [8], pickups: [5], bosses: ["emperor-zoldaad", "lazarov"] }
  ],
  callout: { title: "Weapons Factory crystal answers", text: "Tablet Shard: left crystal ×3. Left chest (Magicite): left ×3, middle ×3. Right chest (Hoodwink Garb): middle ×3, right ×2. Bridge: middle ×3, right ×3, then use the large crystal. Each path changes with the small crystals, so reset by stepping on the lift and coming back if needed." },
  pickups: [
    { group: "Road to the capital", items: [
      { id: "c4-fire-earrings", name: "Fire Sprite Earrings", note: "Next to the Sanctum of Shantotto. Halves Fire damage; wear them for Ignis.", type: "gear" },
      { id: "c4-shantotto", name: "Shantotto Vision + road loot", note: "Sanctum of Shantotto. Also pick up Hi-Potion ×2 nearby, Knife of Paralysis ×2, and Antidote Herb ×3 on the southern road.", type: "vision" },
      { id: "c4-mozul-shard", name: "Mozul Station Tablet Shard", note: "Lower left corner of the station.", type: "shard" }
    ]},
    { group: "Zoldaad, the Imperial Capital", items: [
      { id: "c4-capital-loot", name: "Capital chests & shards", note: "Healing Spring ×2 in the inn, Phoenix Pinion in the Residential District, and three Tablet Shards: Castle Plaza bottom right, Residential District bottom right, Slums behind the quest objective.", type: "shard" },
      { id: "c4-slums-shop", name: "Slums shop upgrades", note: "Bladed Shield for Rain, Kuki for Lasswell, one Shielded Armor. Skip the Commercial District shops.", type: "gear" }
    ]},
    { group: "Underground Tunnel & Rebel Hideout", items: [
      { id: "c4-tunnel-loot", name: "Underground Tunnel loot", note: "Lucky Bell in the left secret passage, Ether ×2 under the wooden platform, Mist Hi-Potion ×2 at the far end, and two Tablet Shards. The Mist Turbo Ether chest opens later.", type: "gear" },
      { id: "c4-crimson-pot", name: "Magicite Shard from Crimson Pot", note: "Top right corner under the platform. Throw it a Turbo Ether to win and gain a Magicite Shard.", type: "vision" },
      { id: "c4-hideout-loot", name: "Rebel Hideout loot", note: "Robe of Roses, Remedy, Phoenix Pinion, and two Tablet Shards. One is south of the ladder behind the flag room; one is behind the pillar upstairs.", type: "gear" },
      { id: "c4-hideout-shop", name: "Rebel Hideout shop upgrades", note: "Iron Hammer for Lid, Adept's Grimoire for Nichol, Rose Jacket for light armor, plus Turbo Ethers and Mist Ethers.", type: "gear" },
      { id: "c4-tunnel-return", name: "Mist Turbo Ether (return trip)", note: "On the second trip through the tunnel, climb the far-west ladder and go right through the door.", type: "consume" }
    ]},
    { group: "Capital Station & optional caves", items: [
      { id: "c4-station", name: "Capital Station Tablet Shard", note: "Next to the stairs on the right side of the map outside the capital.", type: "shard" },
      { id: "c4-cecil", name: "Cecil Vision + road loot", note: "Sanctum of Cecil, southeast of Capital Station. Pick up Reito on the road and Cursed Ring on the mountain path before the sanctum.", type: "vision" },
      { id: "c4-cave-masters", name: "Gogmagog & Pyroviper Magicite", note: "Optional cave masters. Gogmagog (Lv 34, 78,000 HP) is weak to Wind and Light. Pyroviper (Lv 37, 89,700 HP) is weak to Water and immune to Fire. Each gives a Magicite.", type: "quest" },
      { id: "c4-yshtola", name: "Y'shtola Vision", note: "Sanctum of Light just past the Weapons Factory.", type: "vision" }
    ]},
    { group: "Weapons Factory", items: [
      { id: "c4-factory-loot", name: "Weapons Factory chests", note: "Knife of Blind ×3, Lightning Scroll I ×3, Magicite from the left upper chest, and Hoodwink Garb from the right upper chest.", type: "gear" },
      { id: "c4-factory-shards", name: "Weapons Factory Tablet Shards ×2", note: "Left side during the first bridge puzzle; upper-floor puzzle on the left side after setting the crystals to left ×3.", type: "shard" }
    ]},
    { group: "Castle Dungeon & Zoldaad Castle", items: [
      { id: "c4-dungeon-loot", name: "Dungeon loot & prisoners", note: "Phoenix Pinion ×2, Pulse Cannon, Turbo Ether, another Phoenix Pinion, and two Tablet Shards. The southeast prisoner gives X-Potion + Mist Ether.", type: "gear" },
      { id: "c4-castle-loot", name: "Zoldaad Castle loot", note: "Turbo Ether from a soldier, X-Potion, Kikokusenga, Kaiser Sword behind the urn left of the throne, Mist Turbo Ether by the stairs, and two Tablet Shards.", type: "gear" },
      { id: "c4-mechabo", name: "Mechabo Evolved: final parts", note: "Defeat three Sandworms in southern Zoldaad, then give the parts to Verun at Dwarven Forge for a Magicite.", type: "quest" }
    ]}
  ],
  bosses: [
    { id: "ignis-ch4", name: "Ignis", lvl: "27", hp: "56,000", weak: ["Water"], resist: "Resists Fire", place: "Weapons Factory", badge: "3rd meeting only",
      prep: "Fire Sprite Earrings, Water from Nichol or a Vision, Shell, a healer, and Paralysis recovery.",
      tips: [
        "You meet Ignis three times in the factory. The first two fights are scripted losses: he has 999,999 HP and absorbs Fire. Do not spend items there.",
        "The third meeting is the real fight: 56,000 HP, weak to Water, resists Fire. Use Nichol's Water and Watera, or a Water Vision.",
        "Every hit builds his fury, and Water hits build it faster. His damage rises while his defenses fall, so pair Water pressure with Stagger pressure.",
        "When \"Ignis's fury has reached its apex!\" appears, he starts using Blistering Hellfire and Carmine Inferno. Break him to end the rage early, or heal and Shell up if the gauge is too high.",
        "He can paralyze. Keep a Unicorn Horn or Esuna ready for your healer, and do not let the healer act after the turn you need healing."
      ] },
    { id: "emperor-zoldaad", name: "Emperor of Zoldaad (Sosa)", lvl: "30", hp: "52,000", weak: ["Water"], resist: "No resistances", place: "Zoldaad Castle throne room", badge: "Story + adds",
      prep: "Water attacks, Poison and Blind recovery, area Water damage for Wraith Praetorians.",
      tips: [
        "The Wraith Praetorians beside him are weak to Water and Earth. Water attacks hit both the Emperor and his guards.",
        "He calls in more Praetorians during the fight; \"Soldiers have joined the fray!\" tells you when. Clear them or Stagger them with area attacks.",
        "Every fourth turn he uses Hell's Pillar. He also uses Fira, Bio, Gravity and Blindga, so carry Antidote Herbs and Eye Drops.",
        "Break him before Hell's Pillar if possible. After the fight, check behind the urn left of the throne for the Kaiser Sword."
      ] },
    { id: "lazarov", name: "Lazarov", lvl: "30", hp: "45,000", weak: ["Earth"], resist: "No resistances", place: "The Enterprise", badge: "Three experiments",
      prep: "Earth attacks, Water for Test Subject No. 9, Wind for No. 999, Fire or Light for The Hunger, full area coverage.",
      tips: [
        "Whenever Lazarov is alone he calls his three experiments in the same order: The Hunger, Test Subject No. 9, then No. 999.",
        "The Hunger is weak to Fire and Light and can use Death and Death Claw. Test Subject No. 9 is weak to Water, halves Fire, and petrifies with Petrifying Gaze; bring Gold Needles. No. 999 is weak to Wind and is the toughest of the three.",
        "While an experiment is alive, Lazarov hangs back with Debrave, Deprotect, Cure and Mighty Guard. Remove the debuffs or power through the experiment quickly.",
        "Once No. 999 falls, Lazarov injects Blitz Blood and fights alone. Below half HP he adds Revenge Blast and Graviga; keep everyone topped up and finish with Earth attacks."
      ] }
  ],
  optional: [
    { name: "Evan", lvl: "30", hp: "4,000", weak: "None", tip: "Castle roof story fight. Just attack normally; no weakness is listed. The real follow-up is Lazarov." },
    { name: "Gogmagog", lvl: "34", hp: "78,000", weak: "Wind, Light", tip: "Gogmagog Cave. Every third action is Fist of Ferocity. Below half HP he opens each cycle with Bravery; Debrave offsets it." },
    { name: "Pyroviper", lvl: "37", hp: "89,700", weak: "Water", tip: "Pyroviper Cave. Immune to Fire, acts twice a turn. Burn to Ashes hits everyone every fourth action; Shell and Water attacks are key." }
  ]
}]);
