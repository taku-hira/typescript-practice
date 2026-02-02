export {}

class Player {
    name: string = "";
    backNumber: number = 0;
    position: string = "";
    team: string = "";
    showPlayerInfo() {
        console.log(`${this.name}の背番号は${this.backNumber}で、${this.position}を守っています。`);
    }

    constructor(name: string, backNumber: number, position: string, team: string) {
        this.name = name;
        this.backNumber = backNumber;
        this.position = position;
        this.team = team;
    }
}

// const tanaka = new Player();
// console.log(tanaka);
// tanaka.name = "田中";
// tanaka.backNumber = 2;
// tanaka.position = "second";
// tanaka.team = "中日ドラゴンズ";
// console.log(tanaka);

// const muramatsu = new Player();
// muramatsu.name = "村松";
// muramatsu.backNumber = 5;
// muramatsu.position = "shortstop";
// muramatsu.team = "中日ドラゴンズ";
// console.log(muramatsu);

// function showPlayerInfo(player: Player) {
//     console.log(`${player.name}の背番号は${player.backNumber}で、${player.position}を守っています。`);
// }

// showPlayerInfo(tanaka);
// showPlayerInfo(muramatsu);

const tanaka = new Player("田中", 2, "second", "中日ドラゴンズ");
const muramatsu = new Player("村松", 5, "shortstop", "中日ドラゴンズ");


tanaka.showPlayerInfo();
muramatsu.showPlayerInfo();

