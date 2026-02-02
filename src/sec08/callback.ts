export {}

function showRoundedElement(currentValue: number, index: number, array: number[]) {
    const roundedElement = Math.round(currentValue);
    console.log(`${index}番目の要素${currentValue}の四捨五入は${roundedElement}です。`);
}

const numbers = [1.03, 2.12, 3.21, 4.30, 5.40];

numbers.forEach(showRoundedElement);

numbers.forEach(
    (currentValue: number, index: number, array: number[]) => {
        const roundedElement = Math.round(currentValue);
        console.log(`${index}番目の要素${currentValue}の四捨五入は${roundedElement}です。`);
    }
)


// 通常のアロー式
const func = (radius: number) => {
    return radius * radius * 3.14;
}

// 省略
const func2 = (radius: number) => radius * radius * 3.14;

// 肩宣言を省略
// const func3 = (radius) => radius * radius * 3.14;