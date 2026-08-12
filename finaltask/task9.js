let api = "https://fakestoreapi.com/products";
fetch(api)
.then((response) => {
    return response.json();
})
.then((data) => {
    let container = document.querySelector(".api");
    data.forEach((c) => {
        let card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${c.image}">
            <h2>${c.title}</h2>
            <p>Price : $${c.price}</p>
            <button>Buy for $${c.price}</button>
        `;
        container.append(card);
    });
})
.catch((error) => {
    console.log(error);
});