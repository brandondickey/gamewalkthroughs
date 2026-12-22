window.FFR_CHAPTERS = (window.FFR_CHAPTERS || []).concat([{
  n: 8, roman: "VIII", id: "beyond-hope", title: "Beyond Hope",
  region: "Crystal Tower", levels: "Lv 50–55", shards: 3, party: "All 8 · Give every character a weapon: new gear is in the tower chests",
  intro: "The final chapter is a straight climb with new weapons for every party member and a shop and rest stop just before the end. Set up all eight characters, including reserves, before the point of no return. The final boss is two forms and uses your reserve party through Last Resonance.",
  route: [
    "Floor 1: from the save point, take the first right fork for a shard. At the next fork, take the northwest path for a second shard and the Pilebunker. Take the ramp to Apocalypse, beat the Pearly Pot with an Elixir, grab Chef's Knife ×2, then teleport up.",
    "Floor 2: after the forced Dante fight, take the left path at the first major fork for Laevateinn and a Megalixir. Continue north; left of the save point is Ancient Katana. The exit to the left lets you return to the airship.",
    "Beat Behemoth. Switch to magic when Alluvion says it is effective, and back to physical when Lux opens that route.",
    "Floor 3: cross the invisible tiles. From the third platform, go east first for Book of Eibon; then north and first left for the last shard. Take Hastur Long Barrel, Dragon Whisker, Faerie Bow and Magicite Cryst.",
    "At the last save point, heal, save and set up all eight party members. Crossing the teleporter is the point of no return for this stretch.",
    "Beat Sol without buffing your party. Use the shop and rest stop halfway around the circle after him, then beat Chaotic Darkness's first form and second form.",
    "Finish the final scripted Sol fight with Rain's Limit Burst. Save clear data for the post-game."
  ],
  steps: [
    { title: "Crystal Tower, floor 1", route: [0], pickups: [0] },
    { title: "Floor 2 & Behemoth", route: [1, 2], pickups: [1], bosses: ["behemoth"] },
    { title: "Floor 3", route: [3, 4], pickups: [2] },
    { title: "Sol & Chaotic Darkness", route: [5, 6], bosses: ["sol", "chaotic-darkness-1", "chaotic-darkness-2", "sol-final"] }
  ],
  callout: { title: "Before the point of no return", text: "You cannot change equipment between the two Chaotic Darkness forms, and its second form brings reserves in through Last Resonance. Equip all eight characters, fill recovery items, and put your best Light Visions on everyone. Before Chaotic Darkness, target Left Hand first: it can revive Right Hand, and both hands together unlock a stronger body skill." },
  pickups: [
    { group: "Crystal Tower, floor 1", items: [
      { id: "c8-f1-weapons", name: "Pilebunker & Apocalypse", note: "Pilebunker is at the end of the northwest path after the second fork. Apocalypse is down the ramp at the north end. Check which character can equip each before moving on.", type: "gear" },
      { id: "c8-f1-shards", name: "Floor 1 Tablet Shards ×2", note: "First right fork from the save point; right side of the northwest path before the Pilebunker chest.", type: "shard" },
      { id: "c8-f1-misc", name: "Chef's Knife ×2 & Pearly Pot", note: "Chef's Knife ×2 is through the south door after the Apocalypse ramp. Give the Pearly Pot an Elixir to win.", type: "consume" }
    ]},
    { group: "Crystal Tower, floor 2", items: [
      { id: "c8-f2-weapons", name: "Laevateinn & Ancient Katana", note: "Laevateinn is in the left dead end at the first major fork. Ancient Katana is left of the save point.", type: "gear" },
      { id: "c8-f2-megalixir", name: "Megalixir", note: "In the second chest of the left dead end on floor 2.", type: "consume" }
    ]},
    { group: "Crystal Tower, floor 3", items: [
      { id: "c8-f3-weapons", name: "Floor 3 weapons", note: "Book of Eibon (east from the third platform), Hastur Long Barrel (second right while walking north after the tiles), Dragon Whisker (west and south), Faerie Bow (near the last save point).", type: "gear" },
      { id: "c8-f3-shard", name: "Last Tablet Shard", note: "From the third platform, go north on the invisible tiles and take the first left. This is shard 98 of 99; the last is in Dragon's Maw.", type: "shard" },
      { id: "c8-f3-extras", name: "Magicite Cryst & last shop", note: "Magicite Cryst is in a chest near the last save point. The shop and rest stop halfway around the circle after Sol sells Magicite, weapons, armor and items.", type: "gear" },
      { id: "c8-reserves", name: "Reserve party loadout", note: "Before Chaotic Darkness, equip all eight characters, give everyone a Light Vision, and spread healing items and Phoenix Downs across both groups.", type: "key" }
    ]}
  ],
  bosses: [
    { id: "behemoth", name: "Behemoth", lvl: "52", hp: "320,000", weak: ["Wind", "Light"], resist: "Halves Earth", place: "Crystal Tower, after floor 2", badge: "Story",
      prep: "Both magic and physical Wind/Light attacks. Full healing for Meteor and Chain Spark.",
      tips: [
        "At the start your attacks barely hurt him. Alluvion then makes magic effective; switch to your strongest spells.",
        "Lux follows and opens Behemoth to physical attacks while magic stops working. Swap to physical Wind or Light attacks.",
        "Near the end he loses both guards and adds Meteor and Chain Spark. Heal before those turns and finish with Limit Bursts or Last Resonance if needed."
      ] },
    { id: "sol", name: "Sol", lvl: "52", hp: "210,000", weak: ["Dark"], resist: "No resistances, but buffs trigger Negation", place: "Crystal Tower, top", badge: "Story",
      prep: "Cecil or Sephiroth for Dark physical, Victoria or Shantotto for Dark magic. Avoid buffing before his Negation is spent.",
      tips: [
        "Use Dark attacks. Do not buff the party before his Negation is spent: buffs trigger Negation, which removes them and is followed by Ultima.",
        "He switches between Protectga and Shellga on himself, and Deprotega and Deshellga on you. Match your damage type to the missing defense where possible.",
        "Below 60% HP he uses Time Unwound to act more often and summons Dark Bahamut. Heal after Negation and before Ultima; do not try to race him while your buffs keep triggering counters.",
        "Stop at the shop and rest halfway around the circle after this fight. Stock up before Chaotic Darkness."
      ] },
    { id: "chaotic-darkness-1", name: "Chaotic Darkness — first form", lvl: "55", hp: "180,000 + 60,000 per hand", weak: ["Light"], resist: "Hands: Wind (left), Earth (right)", place: "Crystal Tower, final boss", badge: "Final boss · form 1",
      prep: "Light attacks for the body. Wind for Left Hand, Earth for Right Hand. Full HP before the finishing blow.",
      tips: [
        "Target Left Hand first. It can revive Right Hand, and while both hands are alive the body uses a special skill.",
        "The body is weak to Light; Left Hand is weak to Wind and Right Hand to Earth. Use area attacks where possible to damage the hands and body together.",
        "It uses Ray of Apocalypse as it dies. Heal the entire party before the finishing blow so the next form does not open on a weakened team.",
        "You cannot change equipment between the two forms. Make sure your reserves are ready."
      ] },
    { id: "chaotic-darkness-2", name: "Chaotic Darkness — second form", lvl: "55", hp: "320,000", weak: ["Light"], resist: "Immune Dark", place: "Crystal Tower, final boss", badge: "Final boss · form 2",
      prep: "Light Visions on all eight characters. Area Light attacks. Last Resonance finishers.",
      tips: [
        "Stay on Light attacks; this form is immune to Dark. Seven sins join three or four at a time, and each defeated sin is replaced until all seven have appeared. Area attacks are efficient.",
        "Kill The Keen of Fury early. Below half HP Chaotic Darkness devours it to heal, gain +30% Attack and Magic, and act three times per turn.",
        "This is an All-Out Battle: each character can use Last Resonance for 0 MP. It deals a large hit plus the Vision's Resonance, finishes targets below about 30% HP, then swaps the user out for a reserve.",
        "Use Last Resonance when the acting character can leave safely and the target is nearly down. Keep healing available after the swap; the reserve member may be your only healer."
      ] },
    { id: "sol-final", name: "Sol — final duel", lvl: "55", hp: "13,500", weak: ["Dark"], resist: "Scripted final fight", place: "Crystal Tower", badge: "Finale",
      prep: "Rain's Limit Burst: Crimson Onslaught or Infinity Drive.",
      tips: [
        "His HP will not drop below 60%, then 40%, then 20%; the floor lowers each turn he takes.",
        "Once the last floor is gone, finish him with one of Rain's Limit Bursts: Crimson Onslaught or Infinity Drive.",
        "This fight is scripted. If damage seems capped, keep taking turns until the floor drops instead of changing your build."
      ] }
  ],
  optional: []
}]);
