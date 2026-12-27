const homeScreen = document.querySelector(".home-screen");
const searchScreen = document.querySelector(".search-screen");
const searchBtn = document.getElementById("search-btn");

let cartQuantityElem = document.querySelector(".js-cart-quantity");
let cartQuantity = 0;
homeScreen.addEventListener("click", (event) => {
  // cartQuantity++;
  // cartQuantityElem.textContent = cartQuantity;
  // const clickedElement = event.target.closest(".button");
  const button = event.target.closest(".product-button");
  if (button === null) return;
  // closest()

  // console.log(clickedElement);
  // ------------------------------------------------------------------

  const card = button.closest(".product-card");
  const select = card.querySelector(".product-select");
  const addedCartText = card.querySelector(".product-addcart-text");
  const addedCartImage = card.querySelector(".added-card img");
  handleClick(select);

  addedCartText.textContent = `Added`;

  addedCartImage.classList.add("products-checkmark-img");
  addedCartImage.src = "imagess/checkmark.png";

  addedCartImage.hidden = false;

  setTimeout(() => {
    addedCartText.textContent = "";
    // addedCartImage.src = "";
    addedCartImage.hidden = true;
  }, 2000);
});
function handleClick(select) {
  cartQuantity += Number(select.value);
  cartQuantityElem.textContent = cartQuantity;
}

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
    // evet delegation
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

      //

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
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}
searchBtn.addEventListener("click", () => {
  homeScreen.hidden = true;
  searchScreen.hidden = false;
  fetchSearchData();
});

// const handleRender = async () => {
//   const data = await fetchData();
// };
