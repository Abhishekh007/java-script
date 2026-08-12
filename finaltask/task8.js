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
                <h2>Title: ${c.title}</h2>
                <p class="description">
                    Description: ${c.description.slice(0, 20)}...
                </p>
            `;
            product.prepend(image);
            container.append(product);
        });
    })
    .catch((error) => {
        console.log(error);
    });