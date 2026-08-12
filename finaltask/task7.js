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
            let image = document.createElement("img");
            image.src = c.image;
            image.alt = c.title;
            product.innerHTML = `
                <h2>Product: ${c.title}</h2>
                <p class="rating">
                    Rating: ${c.rating.rate}
                </p>
                <p class="reviews">
                    Reviews: ${c.rating.count}
                </p>
            `;
            product.prepend(image);
            container.append(product);
        });
    })
    .catch((error) => {
        console.log(error);
    });