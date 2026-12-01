let seconds = 1;
let id = null;

function displayTime() {
    const timeElement = document.getElementById("time");
    timeElement.innerText = seconds;

    seconds++;
}

function handleStart() {
    id = setInterval(displayTime, 1000);
}

function handleStop(){
    clearInterval(id);
}

// ----------------------------------

// function show(txt) {
//     console.log("----", txt);
// }


// setTimeout(show, 10000, "hello");
