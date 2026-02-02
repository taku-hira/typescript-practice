export {}

const list: number[] = [1, 2, 3];

const list2: number[] = [];

for (const item of list) {
    console.log(item);
}

// 連想配列

const player: {[key: string]: number} = {
    "Tanaka": 2,
    "muramatsu": 6,
    "Takahashi": 19
}

for (const key in player) {
    console.log(`${key}の背番号は${player[key]}です。`);
}