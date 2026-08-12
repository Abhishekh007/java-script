let api = "https://fakestoreapi.com/products";
let container = document.querySelector(".api");
fetch(api)
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        data.forEach((c) => {
            let imageBox = document.createElement("div");
            imageBox.className = "image-box";
            let image = document.createElement("img");
            image.src = c.image;
            image.alt = c.title;
            imageBox.append(image);
            container.append(imageBox);
        });
    })
    .catch((error) => {
        console.log(error);
    });