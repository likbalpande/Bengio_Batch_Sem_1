function calculate(a, b, cb) {
    if (a < 0 || b < 0) {
        alert("Invalid input");
        return 0;
    }
    const ans = cb(a, b);
    return ans;
}

const x = 20;
const y = 30;

const ans = calculate(x, y, function (a, b) {
    return a + b;
});
console.log("ans:", ans);
