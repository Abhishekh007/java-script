let api = "https://fakestoreapi.com/products";
let container = document.querySelector(".api");
fetch(api)
    .then((response) => {
        return response.json();
    })
    .then((products) => {
        products.forEach((c) => {
            let card = document.createElement("div");
            card.innerHTML = `
                <h2>${c.title}</h2>
                <img src="${c.image}" width="200">
                <p>Price : $${c.price}</p>
                <p>Category : ${c.category}</p>
                <p>Rating : ${c.rating.rate}</p>
            `;
            container.append(card);
        });
    })
    .catch((error) => {
        console.log(error);
    });
