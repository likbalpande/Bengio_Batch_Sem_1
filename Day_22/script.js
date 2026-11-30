// function add(x, y) {
//     const ans = x + y;
//     return ans;
// }

// function mul(x, y) {
//     const ans = x * y;
//     return ans;
// }

// function calculate(a, b, cb) {
//     if (a > 0 && b > 0) {
//         const res = cb(a, b);
//         console.log(res);
//     } else {
//         console.log("Error...");
//     }
// }

// const m = 10;
// const n = 20;

// calculate(m, n, add);

// console.log("END");

// ------------------------------------

// console.log("START");

// function show() {
//     window.console.log("Hello");
// }

// window.setTimeout(show, 0);

// console.log("END");

// ------------------------------------

function helper() {
    const timeElement = document.getElementById("time");

    const oldValue = timeElement.innerText;

    const newValue = Number(oldValue) + 1;

    timeElement.innerText = newValue;
}

function handleStart() {
    setInterval(helper, 1000);
}
