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
            <h2>Title: ${c.title}</h2>
            <p>
                Category: ${c.category}
            </p>
            <p>
                Description: ${c.description.slice(0, 100)}...
            </p>
            <p>
                Price: $${c.price}
            </p>
            <p>
                Rating: ${c.rating.rate}
            </p>
            <p>
                Reviews: ${c.rating.count}
            </p>
            <button class="buy">
                Buy Now
            </button>
        `;
        container.append(card);
    });
})
.catch((error) => {
    console.log(error);
});