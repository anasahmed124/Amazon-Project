async function fetchSearchData() {
  try {
    const productInput = document.getElementById("product-input").value;
    const response = await fetch(
      `https://dummyjson.com/products/search?q=${productInput}`,
    );

    const data = await response.json();
    console.log(data);
    data.products.forEach((product) => {
      const card = document.createElement("div");
      card.classList.add("product-card");

      const image = document.createElement("img");
      image.classList.add("product-image");
      image.src = product.images[0];
      card.appendChild(image);

      const title = document.createElement("h3");
      title.textContent = product.title;
      card.appendChild(title);

      const price = document.createElement("p");
      price.textContent = `$${product.price}`;
      card.appendChild(price);

      const rating = document.createElement("p");
      rating.textContent = `Rating: ${product.rating}`;
      card.appendChild(rating);

      const select = document.createElement("select");
      for (let i = 1; i <= 10; i++) {
        const option = document.createElement("option");
        option.value = i;
        option.textContent = i;
        select.appendChild(option);
      }
      card.appendChild(select);

      const button = document.createElement("button");
      button.textContent = "Add to Cart";
      card.appendChild(button);

      searchScreen.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

const amazonBtn = document.getElementById("amazon-btn");
amazonBtn.addEventListener("click", () => {
  homeScreen.hidden = false;
  searchScreen.hidden = true;
});
