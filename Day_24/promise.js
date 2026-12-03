const URL = "https://dummyjson.com/products?select=title,price&limit=10&skip=25";

async function getData() {
    const res = await fetch(URL);
    const data = await res.json();
    console.log(data);
}
