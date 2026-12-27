fetchSearchData();
async function fetchSearchData() {
  // try {
  const productInput = document.getElementById("search-input").value;
  // console.log("search-input");

  console.log(productInput);

  const response = await fetch(
    `https://dummyjson.com/products/search?q=${encodeURIComponent(productInput)}`,
  );

  const data = await response.json();
  homeScreen.textContent = "";
  console.log(data);
  searchScreen.hidden = true;
  // NOTE evet delegation
  // تقسيم الفانكشنز اكتر , كل واحدة ليها دور وخلصت
  // varibals فق=وق
  // button parent evet listens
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
    const rateImg = document.createElement("img");
    rateImg.classList.add("products-image");
    rating.textContent = numrRating;
    rateImg.src = `imagess/rating${numrRating}.jpeg`;
    review.appendChild(rateImg);
    // if (numrRating === 5) {
    // } else if (numrRating === 4) {
    //   rateImg.src = "imagess/rating4.jpeg";

    //   review.appendChild(rateImg);
    // } else if (numrRating === 3) {
    //   rateImg.src = "imagess/rating3.jpeg";

    //   review.appendChild(rateImg);
    // } else if (numrRating === 2) {
    //   rateImg.src = "imagess/rating2.jpeg";

    //   review.appendChild(rateImg);
    // } else if (numrRating === 1) {
    //   rateImg.src = "imagess/rating1.jpeg";

    //   review.appendChild(rateImg);
    // }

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
    // console.log({ cartQuantity });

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

    const addedCartImage = document.createElement("img");

    const addedCartText = document.createElement("h3");
    addedCartText.classList.add("product-addcart-text");
    addedCartText.textContent = "";
    const addedBox = document.createElement("div");
    addedBox.classList.add("added-card");

    // button.addEventListener("click", () => {});
    addedBox.appendChild(addedCartImage);

    addedBox.appendChild(addedCartText);
    card.appendChild(addedBox);
    button.classList.add("product-button");
    button.textContent = "Add to Cart";
    card.appendChild(button);

    homeScreen.appendChild(card);
  });
  //   } catch (error) {
  //     console.error("Error fetching data:", error);
  //   }
}
searchBtn.addEventListener("click", () => {
  // homeScreen.hidden = true;
  // searchScreen.hidden = false;
  fetchSearchData();
});

// const handleRender = async () => {
//   const data = await fetchData();
// };

const amazonBtn = document.getElementById("amazon-btn");
amazonBtn.addEventListener("click", () => {
  // homeScreen.hidden = false;
  // searchScreen.hidden = true;
  homeScreen.textContent = "";
  fetchData();
});
// NOTE code stractsher function in js
// this , constractor function , prototype , call vs apply vs bind
// clean code
//evet loop
addEventListener("keydown", () => {
  fetchSearchData();
});
