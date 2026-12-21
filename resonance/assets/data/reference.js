window.FFR_REFERENCE = {
  party: [
    { name: "Rain", role: "Sentinel", element: "Fire", joins: "Start", note: "Tank and Fire attacker. Provoke, Protect, Flame Sword. Greatsword and heavy armor." },
    { name: "Lasswell", role: "Breaker", element: "Ice", joins: "Start", note: "Katana physical damage and Ice. The only character with Spellblade skills. Dawn Frost and Ice Splitter carry early Stagger." },
    { name: "Fina", role: "Medic", element: "Light", joins: "Chapter 1", note: "Healer with Light damage. Cure, Esuna, Raise, Shellga, Curaga, and later Arise and Reraise. Bows use Sanctity for healing and Light." },
    { name: "Lid", role: "Commando", element: "Earth", joins: "Chapter 2", note: "Hammer user with Earth attacks and Mechabo skills. Mechamog Scan adds a weakness to Ultima Weapon." },
    { name: "Nichol", role: "Synergist", element: "Water", joins: "Chapter 3", note: "Water magic, Libra, Dispel and party Formations. Formation: Bulwark and Aqua Blast are standouts." },
    { name: "Jake", role: "Commando", element: "Wind", joins: "Chapter 4", note: "Gun user with Wind attacks and a luck mechanic. Heavy single-target damage; little direct support." },
    { name: "Sakura", role: "Commando", element: "Lightning / Dark", joins: "Chapter 5", note: "Pure magic damage. Sage's Eye and Concentrate boost her spells; Tonitus and Blighted Gloom are key skills." },
    { name: "Archwitch Fina", role: "Saboteur", element: "Dark", joins: "Chapter 3 temporary, Chapter 5 permanent", note: "Whip user with Dark magic, Gravity, Bio, Allure and debuffs. Safety Bit protects her from Death; don't use her physical whip on sleeping Intangir." }
  ],
  flow: [
    { step: "1", title: "Scan", text: "Use Libra or target info to find weaknesses. First-time weaknesses may show as \"?\" until you hit the right element." },
    { step: "2", title: "Break", text: "Hit weaknesses to drain the Stagger gauge three times faster. Watch the preview on the gauge before you confirm." },
    { step: "3", title: "Bonus Phase", text: "Whoever Staggers an enemy gets an extra action at the end of the round. A Stagger also cancels the enemy's turn and its devastating attack." },
    { step: "4", title: "Sweep & Resonate", text: "Stagger every enemy in the same turn for a Sweeping Stagger: the whole party gets a bonus action, then a Vision can fire its Resonance." }
  ],
  tips: [
    { tag: "Core loop", title: "Weakness first, damage second", text: "A weakness hit does ×1.5 damage and ×3 Stagger damage. Neutral hits are ×1.0 and resisted hits are ×0.5. Against a boss, ask what breaks it before you ask what hits hardest." },
    { tag: "Defense", title: "Read the turn timeline", text: "The timeline at the top shows who acts next. When an enemy glows red or its turn icon shows \"!\", it is readying a devastating attack. Break it before that turn, or select Defend for everyone who cannot take the hit." },
    { tag: "Bosses", title: "Do not kill the escorts first by habit", text: "Some bosses punish you for clearing adds: The Hunger calls replacements, Hell's Rider gets a new skill when alone, and Chaotic Darkness gets stronger when a hand is revived. Read the tips for each fight." },
    { tag: "Visions", title: "Equip a Vision on everyone and swap often", text: "A Vision adds stats and a whole command list. Tronn gives Black Magic and Leah gives White Magic early. Match Visions to the next boss's weakness and keep using them to raise Mastery Rank." },
    { tag: "Visions", title: "Spend Magicite with purpose", text: "Magicite Shard unlocks Awakening 2, Magicite unlocks 3, and Magicite Cryst unlocks 4. Awaken the Visions your current party uses most; the Colosseum shop sells all three after the Gladiator League." },
    { tag: "Espers", title: "Summon for three turns of extra damage", text: "Fina and Archwitch Fina can summon Espers for 50 MP. An Esper stays for three turns and acts on its own. Only one Esper can be active at a time, so time the summon for a Stagger window." },
    { tag: "Items", title: "Coloured pots are item checks", text: "Citrine, Viridian, Crimson, Violet, Azure and Pearly Pots ask for a specific item: usually Ether, Mist Ether, Turbo Ether, X-Ether, Mist Turbo Ether or Elixir. Give the right item and the fight ends with a large MRP reward." },
    { tag: "Farming", title: "Switch to Expert for pots and Cactuars", text: "You can change difficulty at any time from Options → Gameplay while inside a save. Expert gives ×1.5 MRP, not more EXP or gil. Switch to Expert before the final hit on a pot, then switch back if the normal enemies are too tough." },
    { tag: "Farming", title: "Use Noctis's Barrage on Cactuars", text: "Barrage always hits, which matters against Cactuars and Metal Gigantuars with extreme evasion or defense. Combine Barrage with multi-action skills for 16 guaranteed hits." },
    { tag: "Gear", title: "Elemental resistance wins boss fights", text: "A resistance accessory halves damage of that element. Insulated Gloves and Cape of the Raiju change Liquid Thunder and Ramuh from dangerous to manageable; Fire Sprite Earrings do the same for Ignis, and Silver Key for Umbra." },
    { tag: "Rewards", title: "Finish fights on a Stagger", text: "Stagger Finish gives extra MRP, Overkill gives extra gil, and No Damage gives extra EXP. Leave the last enemy alive until it is Staggered, then finish it for more Vision progress." },
    { tag: "Exploration", title: "Look behind buildings and waterfalls", text: "Sparkling items on the world map are real pickups. Town chests hide behind inns, under stairs and in gated gardens; several dungeons hide chests behind waterfalls. Check every dead end before you leave an area." }
  ],
  bonuses: [
    ["No Damage", "Win without taking any damage", "More EXP"],
    ["Overkill", "Attack again after all enemies fall in the bonus phase", "More gil"],
    ["Stagger Finish", "Defeat the last enemy while it is Staggered", "More MRP"]
  ],
  status: [
    ["Poison", "Antidote Herb, Esuna, Remedy", "Struck by Bio, Poison Needle, Venom Breath, Secrete Acid"],
    ["Blind", "Eye Drops, Esuna, Remedy", "Blindga, Flash, Bad Breath"],
    ["Silence", "Echo Herb, Esuna, Remedy", "Silence, Bad Breath, Silencega"],
    ["Sleep", "Herb of Awakening, Esuna, Remedy", "Sleep, Sleep Gas, Sleep Slash. A physical hit wakes the target."],
    ["Paralysis", "Unicorn Horn, Esuna, Remedy", "Paralysis Slash, Body Slam, Mind Blast. Jeweled Ring blocks it."],
    ["Confuse", "Smelling Salts, Esuna, Remedy", "Confuse, Bad Breath. Calm Armlet blocks it."],
    ["Petrify", "Gold Needle, Esuna, Remedy", "Petrifying Gaze. Jeweled Ring blocks it. All four party members petrified is a wipe."],
    ["Charm", "Monk's Prayer Beads blocks it; Remedy or Esuna cures it", "Allure, Slap"],
    ["Doom", "Win before the countdown ends; Remedy cures it", "Doom, Phantom Train, Archwitch Fina"],
    ["Instant KO", "Raise, Arise, Phoenix Down; Safety Bit blocks it", "Death, Zantetsuken, Blaster"]
  ],
  postgame: [
    { id: "pg-maw", title: "Dragon's Maw & Adept's Armlets", meta: "Lv 55+ · 7 chests · 1 Tablet Shard", body: "Buy eight Adept's Armlets from the airship weapons vendor before entering; each doubles EXP for its wearer. Beat Intangir with magic only, then Rogue Magitek Weapon with Reraise on Fina. Loot Excalibur, Masamune, Analysis Hammer, Sniper's Eye, Elixir ×2, Chef's Knife ×3 and Magicite Cryst." },
    { id: "pg-farm", title: "Farm the island outside Dragon's Maw", meta: "Best EXP, MRP and gil loop", body: "Metal Gigantuar gives 150,000 EXP and has 14 HP; use multi-hit attacks such as Noctis's Barrage. Gigantuar gives 600 MRP and is weak to Ice and Water. King Gil Snapper gives 28,000 gil and is weak to Ice; it absorbs most other elements. Use Expert for ×1.5 MRP, finish on a Stagger for ×1.3 MRP, and equip Victoria's MRP Gain +50% at Mastery Rank 7." },
    { id: "pg-shards", title: "Reach 99 Tablet Shards", meta: "Oblivion Palace · 25 boxes", body: "The walkthrough collects 98; the last shard is in Dragon's Maw. The final boxes include Ancient Firearm (76), Adamantite (80), Ancient Whip (84), a second Adamantite (89), Arch Drain (94) and Lightbringer (99). The princess restores another memory at 60 and at 99." },
    { id: "pg-colosseum", title: "Colosseum, Adamantite and Aileen", meta: "8 Adamantite · 8 forged weapons", body: "Clear Fledgling, Brawler and Gladiator leagues first. They unlock Magicite in the shop and give three Adamantite plus the Gaia Hammer. Two more Adamantite come from the 80 and 89 shard boxes; the last three are in Rugged Mountain Path, from the radar north of Olderion, and on a merchant ship. Give one to Aileen on the airship deck for each party member's weapon." },
    { id: "pg-espers", title: "Finish the Espers", meta: "Titan, Bahamut", body: "Break the boulder east of Siren's Tower with the Gaia Hammer from Fledgling Battle 5, then beat Titan. Once you have the other eight Espers, board the airship for a scene and talk to Evan at the helm to start Bahamut. He has no weakness and uses Megaflare when his countdown reaches zero." },
    { id: "pg-arms", title: "Chamber of Arms and the Twelve Legendary Arms", meta: "Lv 50 guardians, then Lv 75 upgrades", body: "Offer each Ancient piece at its matching altar in the Chamber of Arms, north of Dirnado. Beat the Lv 50 guardian to turn it into a Legendary Arm. At character Lv 70 you can refight it at Lv 75 for the + version. Aileen's weapons and the best accessories make these fights much easier." },
    { id: "pg-ultima", title: "Defeat Ultima Weapon", meta: "Lv 70 · 3,900,000 HP · Ardra Crater", body: "After the credits, load clear data and fly to Ardra Crater on the dark island south of Zoldaad. It acts twice a turn and cycles four modes every five turns: Infernus (Wind/Water), Keraunos (Ice/Earth), Cocytus (Fire/Light), Nemea (Lightning/Dark). Heal before every fifth turn and after every Stagger; each fifth turn opens with Ultima Beam. Below 70% HP it uses Colossal Energy Draw for +25% all stats. Below 30% HP it changes mode after every turn, so check with Libra. Lid's Mechamog Scan adds a lasting weakness." },
    { id: "pg-omega", title: "Omega and the Champion League", meta: "Lv 99 · 9,999,999 HP · optional", body: "Omega is the final Champion League fight and is not needed for the platinum. Go in at Lv 99 with maxed Visions, Legendary Arms and the best accessories. It is weak to Thunder, but repeat the same element and it counters; alternate Thunder with another damaging element. Its big attack is Incineration Sphere." },
    { id: "pg-sephiroth", title: "Sephiroth and the 26th Vision", meta: "Lv 45 · Whirlpool Hollow", body: "Sephiroth is the only Vision left after the main story. Beat him in Whirlpool Hollow; his weakness changes by phase, so read the current state and switch elements. He unlocks Will Crystallized when he joins." }
  ],
  sources: [
    { label: "Vorxu — full eight-chapter walkthrough, chests, Tablet Shards and boss cards", url: "https://vorxu.com/final-fantasy-resonance/walkthrough" },
    { label: "Resonance Atlas — route overview, eight dialogue choices, boss hub and Ignis states", url: "https://ffresonanceguide.com/walkthrough" },
    { label: "AllThingsHow — bosses list, early boss stats and beginner tips", url: "https://allthings.how/final-fantasy-resonance-bosses-list" },
    { label: "FF Resonance Wiki (Fextralife) — story boss table and Ignis stats", url: "https://finalfantasyresonance.wiki.fextralife.com/Story_Bosses" },
    { label: "FF Resonance Wiki — weakness multipliers and combat lessons", url: "https://ffresonance.wiki/guides/ff-resonance-boss-weaknesses" },
    { label: "NiaMeowDB — Chapter 5 and 6 boss cross-checks", url: "https://meowdb.com/db/final-fantasy-resonance/guides/chapter-6" },
    { label: "IGN — essential tips and combat guide", url: "https://www.ign.com/wikis/final-fantasy-resonance/Essential_Tips_and_Tricks_-_Final_Fantasy_Resonance" }
  ]
};
