let api = "https://fakestoreapi.com/products";
let container = document.querySelector(".api");
fetch(api)
.then((response) => {
return response.json();
})
.then((data) => {
    data.forEach((c) => {
        let product = document.createElement("div");
        product.innerHTML = `
            <h2>Title: ${c.title}</h2>
            <p>Description: ${c.description.slice(0, 50)}...</p>
            <p>Price: $${c.price}</p>
            <hr>
        `;
        container.append(product);
    });
})
.catch((error) => {
    console.log(error);
});
