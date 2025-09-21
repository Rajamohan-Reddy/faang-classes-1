let arr = [1, 2, 3, 4, 5, 6, 7, 8];

arr.map((eachItem) => console.log(eachItem));

fetch(
  "https://raw.githubusercontent.com/Rajamohan-Reddy/fashion-store-data/main/products.json"
)
  .then((response) => response.json())
  .then((data) => console.log(data[0]));
