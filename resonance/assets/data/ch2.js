window.FFR_CHAPTERS = (window.FFR_CHAPTERS || []).concat([{
  n: 2, roman: "II", id: "eternal-blue", title: "Eternal Blue",
  region: "Dirnado", levels: "Lv 11–20", shards: 15, party: "Lid joins · Visions: Zidane, Noctis, Onion Knight · Esper: Ramuh",
  intro: "Dirnado is the chapter of elemental preparation. Two pieces of Lightning-resistant gear from Dilmagia and Mt. Thunderclap carry you through Liquid Thunder, Ramuh and much of the road ahead. Pay Lid's shortcut fee, clear the Dwarven Forge, survive the Mobliz Shipyard escape, then finish at the Wind Shrine.",
  route: [
    "Land in Dirnado and walk to Dilmagia. Buy the Insulated Gloves and the Composite Bow for Fina before leaving town.",
    "Mt. Thunderclap: pay Lid 1,000 gil for the shortcut. Take the Cape of the Raiju and Tablet Shards, then return to Dilmagia to hand in Elven Maven.",
    "Take the north path on Mt. Thunderclap to Liquid Thunder. After the win, exit to the world map and grab Zidane at the nearby Sanctum of Light.",
    "Optional: use the second Mt. Thunderclap entrance by way of the Sanctum of Light to fight Ramuh at about Lv 18–20.",
    "Dwarven Forge: shop for the Flametongue, Ashura, Silver Bow and Slam Hammer. Beat Mom Bomb, then get Noctis from the nearby Sanctum of Light.",
    "Mobliz Shipyard: collect all chests and shards before the last elevator. During the escape, pull lever 16 (5 + 8 + 3). Beat Adrastea on the cargo train.",
    "Back at the Forge: finish Lyrical Riddles, Arise, Mechabo! and the first two parts of Mechabo Evolved. Stock up on Lightning Scrolls and upgrades.",
    "Wind Shrine: solve the elevator routes, take Tsukiyo no Tachi and Armor of Gales, then beat Aether with Ice. Equip the Wind-resistant katana on Lasswell.",
    "Optional before the airship: beat Shoggoth for a Magicite Shard and visit the Onion Knight's sanctum. Speak to Lid when you are ready to leave."
  ],
  steps: [
    { title: "Dilmagia", route: [0], pickups: [0] },
    { title: "Mt. Thunderclap, Liquid Thunder & Ramuh", route: [1, 2, 3], pickups: [1], bosses: ["liquid-thunder", "ramuh"] },
    { title: "Dwarven Forge & Mom Bomb", route: [4], pickups: [2], bosses: ["mom-bomb"] },
    { title: "Mobliz Shipyard escape", route: [5], pickups: [3], bosses: ["epimetheus", "adrastea"] },
    { title: "Back at the Forge & Wind Shrine", route: [6, 7], pickups: [4], bosses: ["aether"] },
    { title: "Optional after Aether", route: [8], pickups: [5] }
  ],
  callout: { title: "The two Lightning-resistance items", text: "Insulated Gloves (Dilmagia, behind the buildings east of the old man) and Cape of the Raiju (Mt. Thunderclap shortcut chest) each halve Lightning damage. Keep them equipped for Liquid Thunder and Ramuh. They still help against Shoggoth later." },
  pickups: [
    { group: "Dilmagia", items: [
      { id: "c2-gloves", name: "Insulated Gloves", note: "Behind the buildings east of the old man near the crossing. Halves Lightning damage; essential for Liquid Thunder and Ramuh.", type: "gear" },
      { id: "c2-antimagic", name: "Anti-Magic Gear", note: "Shipyard chest after climbing down the ladder. Good magic defense for the chapter.", type: "gear" },
      { id: "c2-dilmagia-gil", name: "1,500 gil", note: "Three chests: on the ladder path, in the house with two beds, and in the shipyard after the last ladder.", type: "consume" },
      { id: "c2-dilmagia-shop", name: "Dilmagia shop upgrades", note: "Engineer's Jackets, Composite Bow for Fina, and Potions, Ethers and Phoenix Downs. Skip the weapons; the Forge has better ones.", type: "gear" },
      { id: "c2-shortcut", name: "Pay Lid's 1,000 gil shortcut", note: "Worth it. The shortcut leads to the Cape of the Raiju and a Tablet Shard.", type: "key" }
    ]},
    { group: "Mt. Thunderclap & Ramuh route", items: [
      { id: "c2-raiju", name: "Cape of the Raiju", note: "Chest on the paid shortcut. Give it to Fina; it halves Lightning damage and adds MP.", type: "gear" },
      { id: "c2-earth-scroll", name: "Earth Scroll I ×2", note: "Dead end south of Mt. Thunderclap after Liquid Thunder. Strong against Liquid Thunder and Ramuh.", type: "consume" },
      { id: "c2-mt-shards", name: "Mt. Thunderclap Tablet Shards ×3", note: "Shortcut path; east path back toward the entrance; second entrance among the rocks.", type: "shard" },
      { id: "c2-ramuh", name: "Ramuh (optional Esper)", note: "Second Mt. Thunderclap entrance via Sanctum of Light. Lv 20, 24,000 HP, weak to Earth. Gives a Magicite Shard and the Ramuh summon.", type: "vision" },
      { id: "c2-zidane", name: "Zidane Vision", note: "Sanctum of Light on the Dirnado world map after Liquid Thunder.", type: "vision" }
    ]},
    { group: "Dwarven Forge", items: [
      { id: "c2-forge-shop", name: "Dwarven Forge upgrades", note: "Flametongue for Rain, Ashura for Lasswell, Silver Bow for Fina, Slam Hammer for Lid, and a Power Vest. The Phalanx is heavy but cuts Speed sharply.", type: "gear" },
      { id: "c2-forge-loot", name: "Dwarven Forge loot", note: "Sledgehammer, Headband, Phoenix Down ×3, and two Tablet Shards on the main and bottom floors.", type: "gear" },
      { id: "c2-elven-maven", name: "Elven Maven rewards", note: "Hand in the evidence to Silvia at the noticeboard. Magicite Shard + 800 gil.", type: "quest" },
      { id: "c2-noctis", name: "Noctis Vision", note: "Sanctum of Light south of Dwarven Forge. Noctis's Barrage never misses, which is the key to Cactuars later.", type: "vision" }
    ]},
    { group: "Mobliz Shipyard", items: [
      { id: "c2-mobliz-gear", name: "Mobliz gear chests", note: "Protective Overcoat, Chocobo Down Charm, Lightning Scroll I ×2, Eye Drops ×3.", type: "gear" },
      { id: "c2-mobliz-shards", name: "Mobliz Tablet Shards ×3", note: "Far west of the entrance; below the ladder in the fence area; beside the red container near the final elevator.", type: "shard" },
      { id: "c2-lever16", name: "Escape code: lever 16", note: "The painted numbers are 5, 8 and 3. Their sum, 16, is the correct lever. Pull it to restore power during the 15-minute escape.", type: "key" }
    ]},
    { group: "Wind Shrine", items: [
      { id: "c2-tsukiyo", name: "Tsukiyo no Tachi", note: "Katana chest up the first elevator route. It halves Wind damage; give it to Lasswell for Aether.", type: "gear" },
      { id: "c2-wind-gear", name: "Wind Shrine gear & items", note: "Armor of Gales, Mist Hi-Potion, and a Magicite Shard hidden below the pillar with the ladder.", type: "gear" },
      { id: "c2-wind-shards", name: "Wind Shrine Tablet Shards ×3", note: "Past the first elevator; beside the stairs to Tsukiyo no Tachi; left of the last elevator before Aether.", type: "shard" },
      { id: "c2-viridian-pot", name: "Viridian Pot reward", note: "In the east room. Give it a Mist Ether to end the fight and gain a large amount of Vision mastery.", type: "key" }
    ]},
    { group: "Optional after Aether", items: [
      { id: "c2-laserblade", name: "Laserblade", note: "On the path just before the bridge to Shoggoth Cave, south of Wind Shrine.", type: "gear" },
      { id: "c2-shoggoth", name: "Shoggoth rewards", note: "Shoggoth Cave, Lv 25, 45,500 HP, weak to Earth and Water magic. Physical attacks do nothing. Drops Turbo Ether and a Magicite Shard.", type: "vision" },
      { id: "c2-onion-knight", name: "Onion Knight Vision & gear", note: "Take the north fork after Shoggoth into Mt. Thunderclap. Chests: 800 gil, Moon Saber, Power Wristbands. Bronze Hammer sits just south of the sanctum.", type: "vision" }
    ]}
  ],
  bosses: [
    { id: "liquid-thunder", name: "Liquid Thunder", lvl: "13", hp: "10,000", weak: ["Earth"], resist: "Immune Lightning", place: "Mt. Thunderclap", badge: "Story",
      prep: "Insulated Gloves, Cape of the Raiju, Lid's Stone, Earth Scroll I.",
      tips: [
        "Nearly every attack it uses is Lightning. Equipped Insulated Gloves and the Cape of the Raiju halve that damage.",
        "Use Lid's Earth attacks. If you have the Earth Scroll I, save it for this fight.",
        "Below 60% HP it starts charging and uses Gigavolt on its next turn. Heal before that turn or break it to cancel the attack."
      ] },
    { id: "ramuh", name: "Ramuh", lvl: "20", hp: "24,000", weak: ["Earth"], resist: "Immune Lightning", place: "Mt. Thunderclap, second entrance", badge: "Optional Esper",
      prep: "Lid with Earth, Insulated Gloves, Cape of the Raiju. Aim for party Lv 18–20.",
      tips: [
        "Almost all of his damage is Lightning, so keep both Lightning-resistance items on.",
        "Once his gauge is below half, he gathers lightning and uses Thunderspark next turn. It can paralyze; heal before it lands or push for the break.",
        "Flash can blind for two turns. Carry Eye Drops or use a physical-light party setup if you are underleveled."
      ] },
    { id: "mom-bomb", name: "Mom Bomb", lvl: "14", hp: "21,000", weak: ["Water"], resist: "Halves Fire", place: "Dwarven Forge", badge: "Story",
      prep: "Nichol's Water or Water Scrolls. Shell if you have it. Antidote items are not needed here.",
      tips: [
        "Use Water on Mom Bomb and on the Great Bombs she calls in. Fire is halved.",
        "At about half HP she shouts \"GONNA BLOW!\" and starts alternating Explode (whole party) with Call in Group.",
        "A killing hit before that point leaves her at 10% HP instead, so keep everyone healthy as she approaches half HP.",
        "Great Bombs use Self-Destruct below 25% HP. Finish them quickly or break them."
      ] },
    { id: "epimetheus", name: "Epimetheus", lvl: "16", hp: "3,645", weak: ["Thunder"], resist: "No resistances", place: "Mobliz Shipyard escape", badge: "Mini-boss",
      prep: "Lightning attacks and a quick Stagger.",
      tips: [
        "Short fight during the escape, with two Security Eyes beside it. Use area Lightning damage if you have it.",
        "Do not spend rare Ethers or Elixirs here; Adrastea is directly after this fight."
      ] },
    { id: "adrastea", name: "Adrastea", lvl: "16", hp: "25,000", weak: ["Thunder", "Water"], resist: "No resistances", place: "Cargo train under Mobliz Shipyard", badge: "Story",
      prep: "Lightning Scroll II, Lightning attacks, full HP and a healer ready.",
      tips: [
        "Every third turn it uses Atomic Ray or Flame Thrower. Heal after those turns.",
        "Partway through, it adds Charge Wave Cannon. After two charges it fires Wave Cannon at the whole party; break it to cancel.",
        "Below 40% HP it needs only one charge, so heal as soon as you see it charging."
      ] },
    { id: "aether", name: "Aether", lvl: "18", hp: "34,000", weak: ["Ice"], resist: "Immune Wind", place: "Wind Shrine", badge: "Story",
      prep: "Tsukiyo no Tachi on Lasswell, Ice attacks, full healing items.",
      tips: [
        "Equip Tsukiyo no Tachi from this shrine on Lasswell; it halves Wind damage, which is most of Aether's output.",
        "Every fourth turn he uses Heavenly Wind on the whole party. He also uses it on his first turn below half HP.",
        "When left alone for two turns he calls a Minion; below half HP he can also call a Guardian. Both are weak to Ice, so area Ice attacks are efficient.",
        "Break him before Heavenly Wind if you can, otherwise heal everyone above the danger line first."
      ] }
  ],
  optional: [
    { name: "Ramuh", lvl: "20", hp: "24,000", weak: "Earth", tip: "Optional Esper at the second Mt. Thunderclap entrance. Bring Lid, Insulated Gloves and the Cape of the Raiju. Break him to stop Thunderspark." },
    { name: "Shoggoth", lvl: "25", hp: "45,500", weak: "Earth, Water (magic)", tip: "Cave south of Wind Shrine. Physical attacks do nothing. Use Earth/Water magic and Shell for the Lightning spells." },
    { name: "Citrine Pot (Siren's Tower)", lvl: "—", hp: "99,999", weak: "None", tip: "Give it an Ether. Coloured pots are item-check enemies, not damage races. Switch to Expert before the last hit for more MRP." }
  ]
}]);
