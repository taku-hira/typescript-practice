export {}

function descOneself(name: string, message: string): any;

function descOneself(name: string, month: number, day: number): any;

function descOneself(name: string, msgOrMonth: number | string, day?: number) {
    let desc = `こんにちは、${name}です。`;
    if(typeof msgOrMonth === "string") {
        desc += `${msgOrMonth}`;
    } else {
        desc += `${msgOrMonth}月${day}日`;
    }
    console.log(desc);
}

descOneself("田中", "今日はいい天気ですね。");
descOneself("村松", 3, 10);