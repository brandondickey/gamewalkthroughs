window.FFR_CHAPTERS = (window.FFR_CHAPTERS || []).concat([{
  n: 1, roman: "I", id: "tailing-the-truth", title: "Tailing the Truth",
  region: "Grandshelt", levels: "Lv 1–15", shards: 12, party: "Rain, Lasswell · Fina joins · Visions: Tronn, Leah, Warrior of Light, Terra, Cloud",
  intro: "Open at the Earth Shrine, follow the trail through Mitra and Grandshelt Castle, then cross the desert and climb Siren's Tower. This chapter teaches weaknesses, Stagger, Visions and elemental resistance. Take the optional side quests before you leave the region: they supply two of the best weapons in the chapter.",
  route: [
    "Earth Shrine: clear the six chests, use the teleport to heal for free, then beat Belmodar.",
    "Mitra: collect the chests, open the cabinet in Rain's house, get the Visions Tronn and Leah, then buy the Bronze Sword and Uchigatana.",
    "Grandshelt Castle: beat Hell's Rider, then let the unwinnable Umbra scene play out. Collect the castle chests.",
    "Royal Capital: shop for the Longsword, Dodanuki, Mage's Glasses and Idaten's Shoes. Pick up Dream of an Idealist by the fountain.",
    "Kol: take the side quest's bridge east for Flamberge. Rent a chocobo before crossing the sinkhole. Do not cross on foot unless you want the Lv 20 Antlion.",
    "Felicitas: start Secrets Unearthed, clear the ruins across the region, then turn it in for Terra and Monk's Prayer Beads.",
    "Kolobos Ruins: clear both The Hunger phases, then head west to Grandport.",
    "Grandport: do The Weight of Mercy for Iwakirimaru. Buy a second Monk's Prayer Beads and Spirit Veil.",
    "Siren's Tower: take Sakura-Fubuki for Lasswell, save at the summit, then beat Siren. Bring Lightning and Charm protection."
  ],
  steps: [
    { title: "Earth Shrine", route: [0], pickups: [0], bosses: ["belmodar"], choices: ["rain"] },
    { title: "Mitra", route: [1], pickups: [1] },
    { title: "Grandshelt Castle", route: [2], pickups: [2], bosses: ["hells-rider"] },
    { title: "Royal Capital & Kol", route: [3, 4], pickups: [3] },
    { title: "Felicitas & Kolobos Ruins", route: [5, 6], pickups: [4], bosses: ["the-hunger"] },
    { title: "Grandport Harbor", route: [7], pickups: [5] },
    { title: "Siren's Tower", route: [8], pickups: [6], bosses: ["siren"], choices: ["fina"], choicePos: "end" },
    { title: "Optional clean-up after Siren", note: "These are still open after the chapter.", pickups: [7] }
  ],
  callout: { title: "Before Siren", text: "Equip Monk's Prayer Beads or use Leah's Nullify Charm. Siren starts using Allure and Slap for Charm below 60% HP. Bring Thunder or Thunder Blade and leave Water attacks at home. Give Lasswell Sakura-Fubuki before the fight." },
  pickups: [
    { group: "Earth Shrine", items: [
      { id: "c1-nodachi", name: "Nodachi", note: "Hidden passage at the top of the main path. An early katana upgrade for Lasswell.", type: "gear" },
      { id: "c1-vest", name: "Bulletproof Vest", note: "Three-chest room east of the route. Put it on Rain or Lasswell.", type: "gear" },
      { id: "c1-flame-scroll", name: "Flame Scroll I ×2", note: "Hidden south path off the main route. Save them for weakness hits.", type: "consume" }
    ]},
    { group: "Mitra", items: [
      { id: "c1-tronn-leah", name: "Tronn & Leah Visions", note: "Tronn grants Black Magic (Fire, Blizzard, Thunder, Blind). Leah grants White Magic (Cure, Shell, Libra, Banish). Equip both.", type: "vision" },
      { id: "c1-mitra-chests", name: "Mitra chest sweep", note: "600 gil, Ether ×2, Tent, Phoenix Down ×4. Look on the pier, in both gated gardens, and behind the inn.", type: "consume" },
      { id: "c1-rain-stash", name: "Rain's hidden 200 gil", note: "Examine the cabinet at the top of Rain's house.", type: "consume" },
      { id: "c1-mitra-shop", name: "Mitra shop upgrades", note: "Bronze Sword, Uchigatana, two Bronze Chestplates, and one Hairband.", type: "gear" }
    ]},
    { group: "Castle road & Grandshelt Castle", items: [
      { id: "c1-castle-chests", name: "Castle chests", note: "Flame Scroll I ×5, Phoenix Down ×4, Mist Potion, Antidote Herb ×4, 400 gil. Check both narrow paths beside the entrance guards.", type: "consume" },
      { id: "c1-flamberge", name: "Flamberge + 500 gil", note: "Side quest Dream of an Idealist. Take the bridge east of Kol, beat Poison Flora, then return to Scott in Kol. 41 Attack and +140 HP for Rain.", type: "quest" }
    ]},
    { group: "Royal Capital & desert", items: [
      { id: "c1-royal-shop", name: "Royal Capital upgrades", note: "Longsword for Rain, Dodanuki for Lasswell, two or three Mage's Glasses, and Idaten's Shoes for Speed.", type: "gear" },
      { id: "c1-royal-sweep", name: "Commercial District sweep", note: "Tablet Shard, Healing Spring, Ether, 600 gil, Potion ×3. The shard is north of the weapon shop by the boxes.", type: "shard" },
      { id: "c1-kol-chests", name: "Kol chests", note: "Tent and Antidote Herb ×3 in the first houses you pass.", type: "consume" },
      { id: "c1-floral-arc", name: "Floral Arc", note: "Take the right fork before the desert sinkhole. A bow for Fina with good Sanctity for her Light damage.", type: "gear" }
    ]},
    { group: "Felicitas & Kolobos Ruins", items: [
      { id: "c1-secrets", name: "Secrets Unearthed rewards", note: "Terra Vision, Magicite Shard, and Monk's Prayer Beads. Start the quest at the Felicitas item shop and gather all three samples.", type: "quest" },
      { id: "c1-felicitas-chests", name: "Felicitas chests", note: "Smoke Bomb ×2, Tent, Ice Scroll I ×2, Unicorn Horn ×2. Two Tablet Shards: behind the inn path and beside the item shop.", type: "consume" },
      { id: "c1-felicitas-shop", name: "Felicitas armor", note: "Two Knight's Jackets for Rain and Lasswell. Keep Floral Arc over the Shortbow for Fina.", type: "gear" },
      { id: "c1-kolobos-loot", name: "Kolobos Ruins loot", note: "Knife of Poison ×2, Prickly Straitjacket, Antidote Herb ×3, Ether ×2. Take the hidden door north for the jacket.", type: "gear" },
      { id: "c1-kolobos-shards", name: "Kolobos Tablet Shards ×2", note: "One behind the first two tanks; one behind the fallen pillar after you repair the bridge.", type: "shard" }
    ]},
    { group: "Grandport Harbor", items: [
      { id: "c1-iwakirimaru", name: "Iwakirimaru + 500 gil", note: "Side quest The Weight of Mercy. Start it in Grandport, finish the Imposter Soldier at Kolobos Ruins, then return to Rolan. 37 Attack katana for Lasswell.", type: "quest" },
      { id: "c1-grandport-chests", name: "Grandport chests & shards", note: "Lightning Scroll I ×2, Smoke Bomb ×2, and two Tablet Shards: by the tree on the west side and on the south pier by the barrels.", type: "shard" },
      { id: "c1-grandport-shop", name: "Grandport boss prep", note: "Second Monk's Prayer Beads, two Surcoats, and a Spirit Veil for Fina. Skip the shop weapons.", type: "gear" },
      { id: "c1-rear-support", name: "Rear Support, Ahoy!", note: "Defeat four Human Traps northeast of Grandport, then return to the chocobo coachman. Magicite Shard + 500 gil.", type: "quest" }
    ]},
    { group: "Siren's Tower", items: [
      { id: "c1-sakura-fubuki", name: "Sakura-Fubuki", note: "Ride the elevator down past the summit save point. 43 Attack katana; give it to Lasswell for Siren.", type: "gear" },
      { id: "c1-tower-shards", name: "Siren's Tower Tablet Shards ×3", note: "Ground floor far right; right of the north hallway; on the path before the final stairs.", type: "shard" },
      { id: "c1-tower-chests", name: "Siren's Tower chests", note: "Ether, Echo Herb ×2, Ether ×2, Monk's Prayer Beads, Magicite Shard. Use the Citrine Pot with an Ether for Vision mastery.", type: "consume" }
    ]},
    { group: "Optional clean-up after Siren", items: [
      { id: "c1-cloud", name: "Cloud Vision", note: "Sanctum of Cloud, in the eastern desert. Cloud adds Water and Lightning physical attacks and Libra.", type: "vision" },
      { id: "c1-marauder", name: "Marauder bounty", note: "Marauder Cave, eastern desert. Lv 15, 30,000 HP, weak to Wind. Drops a Turbo Ether.", type: "quest" },
      { id: "c1-cavern-shard", name: "Cavern of Swords Tablet Shard", note: "At the back of the cavern, northeast of the desert. This is your 12th shard of the chapter.", type: "shard" }
    ]}
  ],
  bosses: [
    { id: "belmodar", name: "Belmodar", lvl: "4", hp: "2,000", weak: ["Fire", "Dark"], resist: "Halves Thunder", place: "Earth Shrine", badge: "Story",
      prep: "Potion ×3, Phoenix Down, Rain's Fire, Lasswell's Blizzard.",
      tips: [
        "Lead with Rain's Fire. Fire and Dark both speed up the Stagger gauge; Belmodar halves Thunder, so do not rely on it.",
        "Lasswell's Blizzard does solid neutral damage while Fire empties the gauge.",
        "Break him before Thwack, or heal to full if the gauge is too high. A Stagger cancels his turn and opens the bonus phase."
      ] },
    { id: "hells-rider", name: "Hell's Rider", lvl: "6", hp: "4,000", weak: ["Ice", "Light"], resist: "No resistances", place: "Grandshelt Castle", badge: "Story",
      prep: "Leah's Banish, Lasswell's Dawn Frost, three Dark Skeletons on the field.",
      tips: [
        "The three Dark Skeletons are weak to Fire and Light. Leah's Banish hits them all and softens Hell's Rider at the same time.",
        "Use Lasswell's Dawn Frost on the boss. It is Ice and physical, so it uses his strength.",
        "Spread damage across the skeletons. Hell's Rider gets a special skill once he is the only enemy left; kill them close together."
      ] },
    { id: "the-hunger", name: "The Hunger", lvl: "9 → 10", hp: "2,500 → 7,000", weak: ["Ice", "Light"], resist: "Weakness changes in phase 2", place: "Kolobos Ruins", badge: "2 phases",
      prep: "Blizzard on Lasswell, Tronn and Terra. Banish and Vanguard Glaive for phase 2. Antidote Herb.",
      tips: [
        "Phase 1: hit Ice. Equip Tronn and Terra on your other two characters so three people can cast Blizzard.",
        "Gravity takes a percentage of current HP, so it cannot KO by itself. Follow-up hits can, so keep HP topped up.",
        "Phase 2: The Hunger changes to Light and brings two Enhanced Wraith Soldiers, also weak to Light. There is no break between phases.",
        "Focus The Hunger. He calls replacements whenever he is alone, so killing the soldiers first only makes more appear.",
        "Bioblaster can poison. Use Antidote Herb, or Terra's Add Deshell to raise magic damage taken by the boss."
      ] },
    { id: "siren", name: "Siren", lvl: "11", hp: "20,000", weak: ["Thunder"], resist: "Halves Water", place: "Siren's Tower", badge: "Story",
      prep: "Monk's Prayer Beads ×2 or Nullify Charm. Warrior of Light's Thunder Blade or Tronn's Thunder. Rain's Flame Sword (learned at Lv 12).",
      tips: [
        "Bring Lightning and leave Water at home. Warrior of Light's Thunder Blade or Tronn's Thunder are the reliable options.",
        "Above 60% HP she uses Wind, Water and Silence. Below 60% she uses Allure, which charms for a turn.",
        "After the first Allure, she can Charm with Allure or Slap every few turns. Monk's Prayer Beads or Leah's Nullify Charm block it.",
        "Keep Fina or Leah on Cure. Rain's Flame Sword is his best damage here if he has reached level 12."
      ] }
  ],
  optional: [
    { name: "Umbra (first fight)", lvl: "17", hp: "99,999", weak: "Light", tip: "Scripted loss in the castle throne room. Attack normally and let the scene finish." },
    { name: "Gilgamesh (first meeting)", lvl: "11", hp: "6,000", weak: "None", tip: "Opening the Genji Gloves chest in Siren's Tower starts a short scripted fight. He takes the gloves back and leaves." },
    { name: "Poison Flora", lvl: "7", hp: "1,200", weak: "Fire, Wind", tip: "Side quest boss east of Kol. Tronn's Fire is the practical weakness. It is immune to status ailments." },
    { name: "Imposter Soldier", lvl: "10", hp: "1,600", weak: "Ice, Dark", tip: "The Weight of Mercy boss at Kolobos Ruins. Bring Unicorn Horns for Knife of Paralysis." },
    { name: "Marauder", lvl: "15", hp: "30,000", weak: "Wind", tip: "Optional cave boss in the eastern desert. Stagger him to cancel Thwack. Below 40% HP he recasts Bravery." }
  ]
}]);
