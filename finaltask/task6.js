let api = "https://fakestoreapi.com/products";
let container = document.querySelector(".api");
fetch(api)
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        data.forEach((c) => {
            let card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <img src="${c.image}" alt="${c.title}">
                <h2>
                   Product Title: ${c.title}
                </h2>
                <p class="description">
                    Description: ${c.description}
                </p>
                <p>
                    Category: ${c.category}
                </p>
                <p class="price">
                    Price: $${c.price}
                </p>
                <p class="rating">
                    Rating: ${c.rating.rate}
                </p>
            `;
            container.append(card);
        });
    })
    .catch((error) => {
        console.log(error);
    });