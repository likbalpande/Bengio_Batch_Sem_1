const URL = "https://dummyjson.com/products";

async function getData() {
    try {
        const res = await fetch(URL);
        const data = await res.json();
        renderUI(data);
    } catch (err) {
        alert("Something went wrong...");
    }
}

getData();

function renderUI(data) {
    // console.log(data);
    const { products } = data;
    console.log(products);

    let i = 0;
    const n = products.length;

    while (i < n) {
        const newDiv = document.createElement("div");
        newDiv.innerHTML = `
        <img src="${products[i].thumbnail}" height="100">
        <h3>${products[i].title}</h3>
        <p>Price: ${products[i].price}</p>
        `;

        const parent = document.getElementById("root");
        parent.appendChild(newDiv);

        i++;
    }
}
