let username = "";
let rollNumber = "";
let city = "";

function handleName(e) {
    username = e.target.value;
    console.log(username);
}

function handleRollNumber(e) {
    rollNumber = e.target.value;
    console.log(rollNumber);
}

function handleCity(e) {
    city = e.target.value;
    console.log(city);
}

function handleShow() {
    console.log(username, rollNumber, city);
}
