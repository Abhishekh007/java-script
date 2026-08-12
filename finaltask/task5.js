let api = "https://fakestoreapi.com/products";
let container = document.querySelector(".api");
fetch(api)
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        data.forEach((c) => {
            let product = document.createElement("div");
            product.className = "product";
            product.innerHTML = `
                <h2>Title: ${c.title}</h2>
                <p class="category">
                    Category: ${c.category}
                </p>
                <p class="price">
                    Price: $${c.price}
                </p>
            `;
            container.append(product);
        });
    })
    .catch((error) => {
        console.log(error);
    });