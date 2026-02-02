export {}

const player = new Map();
player.set("Tanaka", 2);
player.set("muramatsu", 5);
player.set("Takahashi", 19);

const tanaka = player.get("Tanaka");
console.log(`tanakaは${player.get("Tanaka")}です。`);

for(const [key, value] of player) {
    console.log(`${key}の背番号は${value}です。`);
}