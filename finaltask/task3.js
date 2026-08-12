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
            let title = document.createElement("h2");
            title.innerHTML = `Product: ${c.title}`;
            let price = document.createElement("p");
            price.className = "price";
            price.innerHTML = `Price: $${c.price}`;
            let category = document.createElement("p");
            category.innerHTML = `Category: ${c.category}`;
            let image = document.createElement("img");
            image.src = c.image;
            image.alt = c.title;
            product.append(title);
            product.append(price);
            product.append(category);
            product.append(image);
            container.append(product);
        });
    })
    .catch((error) => {
        console.log(error);
    });