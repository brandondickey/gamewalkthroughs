window.FFR_CHAPTERS = (window.FFR_CHAPTERS || []).concat([{
  n: 3, roman: "III", id: "wardens-of-the-aquapolis", title: "Wardens of the Aquapolis",
  region: "Olderion", levels: "Lv 18–26", shards: 15, party: "Nichol joins · Archwitch Fina joins after Lake Dorr · Visions: Firion, Squall, Tidus · Esper: Carbuncle",
  intro: "Olderion moves back and forth between the aquapolis and the wilds around it. Talk to the right people, clear the Cave of Waters, then follow the flood through Old Town and Lake Dorr. Pick up Water resistance before the Water Shrine and collect the three Ruby Fragments for Carbuncle on the way.",
  route: [
    "Arrive in Olderion and gather the three pieces of information at the marked locations. Use the skipping rope game for easy Magicite.",
    "Buy the Warpick for Lid, a Silver Chestplate and at least one Jeweled Ring. Start The Tide from the Sky before leaving the region.",
    "Visit Ruby Cave for the fragment riddle, then collect the three fragments around Olderion and return for the Carbuncle Esper.",
    "Visit the Sanctums for Firion, Squall and Tidus. Pick up Gold Needle ×3 and clear the optional Rukh Cave if you want a Magicite Shard.",
    "Cave of Waters: use the boat and water crystals to collect five chests and two Tablet Shards. Beat Wave Lopros.",
    "Back in Olderion, start Medicinal Mission. Then play Old Town with its split party, grab Lightning Scroll I ×3, and beat Water Dragon.",
    "Re-enter Cave of Waters, take the third shard at the top of the ladders, then beat Leviathan at Lake Dorr.",
    "Rest at the Olderion inn. After the long scene, go west to Waterfall Way. Take Aquatic Veil and Guardian Sword, then continue to Amore.",
    "Amore: buy the Leather Whip for Archwitch Fina, a Knight Armor and a second Jeweled Ring. Take the optional Mindflayer Cave for your first full Magicite.",
    "Water Shrine: solve the crate puzzle, collect Scale Mail and all three Tablet Shards, then beat Alluvion. Board the ship to Zoldaad."
  ],
  steps: [
    { title: "Olderion, the Aquapolis", route: [0, 1], pickups: [0] },
    { title: "Olderion wilds & Sanctums", route: [2, 3], pickups: [1] },
    { title: "Cave of Waters & Wave Lopros", route: [4], pickups: [2], bosses: ["wave-lopros"] },
    { title: "Old Town & Water Dragon", route: [5], bosses: ["water-dragon"] },
    { title: "Lake Dorr & Leviathan", route: [6], bosses: ["leviathan"] },
    { title: "Waterfall Way & Amore", route: [7, 8], pickups: [3, 4] },
    { title: "Water Shrine & Alluvion", route: [9], pickups: [5], bosses: ["alluvion"] },
    { title: "Airship: two stat choices", note: "Talk with Lid and Nichol on the airship. Both give a permanent stat increase.", choices: ["lid", "nichol"] }
  ],
  callout: { title: "Water Shrine crate puzzle", text: "Lower the water with the glowing crystal. Push the movable crate south into line with the others, then go back and raise the water. Cross the crate bridge only after the water is high again. In the second puzzle area, lower the water, push the crate north from the boat, then raise the water to finish the crossing." },
  pickups: [
    { group: "Olderion, the Aquapolis", items: [
      { id: "c3-skips", name: "Skipping rope rewards", note: "Beat 10 jumps for a Magicite Shard, 15 for a Mist Hi-Potion, 20 for a Mist Ether. The girl is outside the inn in the west of the city.", type: "quest" },
      { id: "c3-olderion-shop", name: "Olderion shop upgrades", note: "Warpick for Lid, a Silver Chestplate, and at least one Jeweled Ring. The ring blocks Petrify and Paralysis.", type: "gear" },
      { id: "c3-olderion-loot", name: "Olderion chests", note: "Jeweled Ring by the west boat, Rock Piercer behind the north tree, Mirage Robe at the top of the northeast steps.", type: "gear" },
      { id: "c3-olderion-shards", name: "Olderion Tablet Shards ×4", note: "By the boat at the entrance, in front of the central benches, behind the north tree, and behind the pot on the northeast bridge.", type: "shard" },
      { id: "c3-tide", name: "The Tide from the Sky", note: "Start in Amore. Rewards Magicite Shard + 1,500 gil. Speak with the soldier in town, then chase the pirate leads.", type: "quest" }
    ]},
    { group: "Olderion wilds", items: [
      { id: "c3-carbuncle", name: "Carbuncle Esper", note: "Read the Ruby Cave stele, then collect the fragments southeast, east, and northwest of the city. Return to the stele.", type: "vision" },
      { id: "c3-sanctums", name: "Firion, Squall & Tidus Visions", note: "Three Sanctums around Olderion: Firion (Lightning/Wind breaker), Squall (Fire commando), Tidus (Water/Wind breaker with Hastega).", type: "vision" },
      { id: "c3-rukh", name: "Rukh Cave cleanup", note: "South of Olderion. Gold Needle ×3 on the way. Rukh is Lv 26, 46,800 HP, weak to Wind; drops X-Ether and a Magicite Shard. Jeweled Ring blocks Petrifying Gaze.", type: "quest" }
    ]},
    { group: "Cave of Waters", items: [
      { id: "c3-cave-gear", name: "Cave of Waters chests", note: "Magicite Shard, Total Calisthenics, Shuriken ×3, Ice Scroll I ×2, Ninja Gear. Two chests hide behind waterfalls and side docks.", type: "gear" },
      { id: "c3-cave-shards", name: "Cave of Waters Tablet Shards ×3", note: "Top right of the second area; right of the second save point; at the top of the ladders on the return trip toward Lake Dorr.", type: "shard" },
      { id: "c3-medicinal", name: "Medicinal Mission rewards", note: "Help Sarah in Olderion. Gather Pure Water in Cave of Waters and Rushroom south of Sanctum of Firion. Do not pay 50,000 gil. Magicite Shard + 1,500 gil.", type: "quest" },
      { id: "c3-oldtown", name: "Old Town chests", note: "Mist Hi-Potion near the entrance, Ether at the bridge, Lightning Scroll I ×3 at the far right. Save the scrolls for Water Dragon.", type: "consume" }
    ]},
    { group: "Waterfall Way & Town of Amore", items: [
      { id: "c3-guardian-sword", name: "Guardian Sword", note: "Hidden waterfall passage past the northern wooden bridges. A strong sword upgrade for Rain.", type: "gear" },
      { id: "c3-aquatic-veil", name: "Aquatic Veil", note: "Hidden passage behind the first waterfall in Waterfall Way. Halves Water damage; wear it in Water Shrine.", type: "gear" },
      { id: "c3-waterfall-loot", name: "Waterfall Way other loot", note: "Eye Drops ×2, Devout's Armor under the ladder hole, Phoenix Pinion, and three Tablet Shards.", type: "shard" },
      { id: "c3-amore-shop", name: "Amore shop upgrades", note: "Leather Whip for Archwitch Fina, a Knight Armor, and a second Jeweled Ring for Mindflayer Cave.", type: "gear" },
      { id: "c3-amore-loot", name: "Amore chests & shards", note: "Aegis Robe in the inn, Water Scroll I ×2 by the armor shop, Morning Star under the north platform. Two Tablet Shards: behind the tree across the bridge and left of the north bridge.", type: "gear" }
    ]},
    { group: "Mindflayer Cave (optional)", items: [
      { id: "c3-blessed-cults", name: "Blessed Cults", note: "On the road to Mindflayer Cave, west of Amore.", type: "gear" },
      { id: "c3-mindflayer", name: "Mindflayer's first Magicite", note: "Lv 28, 52,000 HP, weak to Earth. Drops Mist Turbo Ether and a full Magicite. Kill the two Mind Elementals with Fire first.", type: "vision" }
    ]},
    { group: "Water Shrine", items: [
      { id: "c3-water-gear", name: "Water Shrine chests", note: "Magicite Shard, Scale Mail, R'lyeh Text, Lightning Scroll I ×3, Piercing Mace, Calm Armlet. Two chests hide behind waterfalls near the entrance.", type: "gear" },
      { id: "c3-water-shards", name: "Water Shrine Tablet Shards ×3", note: "Before the northern entrance after lowering the water; right of the ladder in the second puzzle; left of the final ladder before the boss platform.", type: "shard" },
      { id: "c3-viridian", name: "Viridian Pot", note: "In the side room off the entrance. Give it a Mist Ether to win and gain Vision mastery.", type: "key" }
    ]}
  ],
  bosses: [
    { id: "wave-lopros", name: "Wave Lopros", lvl: "20", hp: "21,000", weak: ["Ice"], resist: "No resistances", place: "Cave of Waters", badge: "Story",
      prep: "Ice for the boss, Lightning for Azure Snapper, Wind for Land Snapper.",
      tips: [
        "The two Snappers have different weaknesses: Azure Snapper is weak to Lightning, Land Snapper to Wind. Save Ice for Wave Lopros.",
        "Every third turn it marks a Snapper and devours it next turn, gaining Bravery from Azure Snapper or Faith from Land Snapper. Kill the marked Snapper first to waste its turn.",
        "Once both Snappers are gone it spends a turn calling new ones. That is a free damage window."
      ] },
    { id: "water-dragon", name: "Water Dragon", lvl: "21", hp: "24,000", weak: ["Thunder"], resist: "Halves Water", place: "Old Town, Olderion", badge: "Story",
      prep: "Lightning Scroll I ×3 from Old Town, Lightning attacks, Aquatic Veil if you have it.",
      tips: [
        "Throw the three Lightning Scroll I from the last Old Town chest. They hit its weakness and speed up the Stagger.",
        "It cycles Watera/Charge, Blaze/Aqua Breath, Watera/Charge, then Octo-Strike or Thwack. Break it before the fourth step.",
        "Partway through, it gets angry and replaces Octo-Strike/Thwack with Bubble Breath every fourth turn. Heal before it lands.",
        "You cannot flee this fight. Keep at least one character on healing duty."
      ] },
    { id: "leviathan", name: "Leviathan", lvl: "23", hp: "40,000", weak: ["Thunder"], resist: "Halves Water", place: "Lake Dorr", badge: "2-phase cycle",
      prep: "Fire for the Orbs of Light, Thunder for Leviathan, your best healing and Lightning items.",
      tips: [
        "Destroy the three Orbs of Light first. They are weak to Fire, halve Ice, and spend their turns putting Deshell, Deprotect and Blind on your party.",
        "When the Orbs fall, Luka's song weakens Leviathan's Attack, Defense, Magic and Spirit. That is the window for your Thunder attacks.",
        "Three turns after the Orbs break, she uses Tsunami on the whole party, then the Orbs return. After four cycles, Tsunami becomes Killer Tsunami.",
        "While the Orbs are up, she casts Maelstrom every third turn. Reapply your protections and heal before Tsunami; do not try to power through the Orbs with Thunder."
      ] },
    { id: "alluvion", name: "Alluvion", lvl: "26", hp: "48,000", weak: ["Thunder"], resist: "Immune Water", place: "Water Shrine", badge: "Story",
      prep: "Aquatic Veil, Lightning attacks, area attacks for Prism Cores, full healing.",
      tips: [
        "Bring Thunder and leave Water at home; Water is immune. Aquatic Veil halves her Watera, Waterga and Maelstrom damage.",
        "Every few turns she summons Prism Cores: three at a time, or five below half HP. They share her Lightning weakness.",
        "Destroy the Cores before she absorbs them. Graceful Deluge hits harder for each Core still standing and fails if all are gone.",
        "She uses The Divine Signet once per cycle. Heal after it, then go back to clearing Cores before building damage on Alluvion."
      ] }
  ],
  optional: [
    { name: "Rukh", lvl: "26", hp: "46,800", weak: "Wind", tip: "Rukh Cave, south of Olderion. Immune to Earth. Jeweled Ring blocks Petrifying Gaze. Below half HP it opens each cycle with Mighty Guard for Protect." },
    { name: "Mindflayer", lvl: "28", hp: "52,000", weak: "Earth", tip: "Mindflayer Cave, west of Amore. Kill the two Mind Elementals with Fire first. Mind Blast hits every third action; Jeweled Ring blocks Paralysis." }
  ]
}]);
