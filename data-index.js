// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  castle: { n: "Castles", count: 1144, min: 10, person: 0, f: ["Located in", "Style"] },
  ruin: { n: "Castle ruins", count: 355, min: 5, person: 0, f: ["Located in"] },
  chateau: { n: "Châteaux and manor houses", count: 412, min: 8, person: 0, f: ["Located in", "Style"] },
  palace: { n: "Palaces", count: 652, min: 10, person: 0, f: ["Located in", "Style", "Architect"] },
  fort: { n: "Forts and citadels", count: 659, min: 8, person: 0, f: ["Located in"] },
  walls: { n: "City walls and gates", count: 244, min: 8, person: 0, f: ["Located in"] }
};
