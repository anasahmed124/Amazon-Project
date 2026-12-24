function getRndInteger() {
  return Math.floor(Math.random() * (3000 - 20 + 1)) + 20;
}

fetchData();
async function fetchData() {
  try {
    const response = await fetch(`https://dummyjson.com/products`);

    const data = await response.json();
    console.log(data);
    searchScreen.hidden = true;

    data.products.forEach((product) => {
      const card = document.createElement("div");
      card.classList.add("product-card");

      const image = document.createElement("img");
      image.classList.add("product-image");
      image.src = product.images[0];
      card.appendChild(image);

      const title = document.createElement("h3");
      title.classList.add("product-title");
      title.textContent = product.title;
      card.appendChild(title);

      const rating = document.createElement("p");
      rating.classList.add("product-rating");

      let numrRating = Math.round(product.rating);

      const review = document.createElement("div");
      review.classList.add("product-review");
      review.appendChild(rating);
      if (numrRating === 5) {
        const imageRating5 = document.createElement("img");
        imageRating5.classList.add("products-image");
        imageRating5.src = "imagess/rating5.jpeg";

        rating.textContent = numrRating;
        review.appendChild(imageRating5);
      } else if (numrRating === 4) {
        const imageRating4 = document.createElement("img");
        imageRating4.classList.add("products-image");
        imageRating4.src = "imagess/rating4.jpeg";

        rating.textContent = numrRating;
        review.appendChild(imageRating4);
      } else if (numrRating === 3) {
        const imageRating3 = document.createElement("img");
        imageRating3.classList.add("products-image");
        imageRating3.src = "imagess/rating3.jpeg";

        rating.textContent = numrRating;
        review.appendChild(imageRating3);
      } else if (numrRating === 2) {
        const imageRating2 = document.createElement("img");
        imageRating2.classList.add("products-image");
        imageRating2.src = "imagess/rating2.jpeg";

        rating.textContent = numrRating;
        review.appendChild(imageRating2);
      } else if (numrRating === 1) {
        const imageRating1 = document.createElement("img");
        imageRating1.classList.add("products-image");
        imageRating1.src = "imagess/rating1.jpeg";

        rating.textContent = numrRating;
        review.appendChild(imageRating1);
      }

      /* function rating (Math.floor(product.rating * 2) / 2){

      }*/

      const random = document.createElement("span");
      random.classList.add("product-random");
      random.textContent = `(${getRndInteger()})`;
      review.appendChild(random);

      // card.appendChild(random);

      card.appendChild(review);
      const price = document.createElement("p");
      price.classList.add("product-price");
      price.textContent = `$${product.price}`;
      card.appendChild(price);

      const select = document.createElement("select");
      select.classList.add("product-select");

      for (let i = 1; i <= 10; i++) {
        const option = document.createElement("option");
        option.value = i;
        option.textContent = i;
        select.appendChild(option);
      }
      card.appendChild(select);

      const button = document.createElement("button");

      const addedCart = document.createElement("p");
      addedCart.classList.add("product-added");
      addedCart.textContent = "";

      button.addEventListener("click", () => {
        addedCart.classList.add("product-addcart-text");
        addedCart.textContent = `Added`;
        setTimeout(() => {
          addedCart.textContent = "";
        }, 2000);
      });
      card.appendChild(addedCart);

      button.classList.add("product-button");
      button.textContent = "Add to Cart";
      card.appendChild(button);

      homeScreen.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
const homeScreen = document.querySelector(".home-screen");
const searchScreen = document.querySelector(".search-screen");
const searchBtn = document.getElementById("search-btn");

searchBtn.addEventListener("click", () => {
  homeScreen.hidden = true;
  searchScreen.hidden = false;
  fetchSearchData();
});
