export {}

function showSigma2N(n: number) {
    let ans = 0;
    for (let i = 1; i <= n; i++) {
        ans += i;
    }
    console.log(`1から${n}までの合計は${ans}です。`);
}

showSigma2N(10);