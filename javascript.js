const products = [
  { name: "Smartphone", price: 800, category: "electronics" },
  { name: "Headphones", price: 150, category: "electronics" },
  { name: "Coffee Maker", price: 100, category: "home appliances" },
  { name: "Blender", price: 250, category: "home appliances" },
  { name: "Laptop", price: 1200, category: "electronics" },
  { name: "T-shirt", price: 50, category: "clothing" },
  { name: "Sneakers", price: 300, category: "clothing" },
  { name: "OGSneakers", price: 2000, category: "drip" },
];
// Case 1
let productsFiltered = products.filter((object) => object.price <= 200);

console.log(productsFiltered);

let nameOfProductsOnly = products.map((object) => object.name);

console.log(nameOfProductsOnly);

let electronicProductNames = products
  .filter((product) => product.category === "electronics")
  .map((products) => products.name);

console.log(electronicProductNames);

let luxuryProducts = products.some((object) => object.price > 1000);
console.log(luxuryProducts);

const totalShopValue = products.reduce(
  (acc, currVal) => acc + currVal.price,
  0
);
console.log(totalShopValue);

// Case 2

const cheapItems = products.filter((object) => object.price < 200);
const cheapItemNames = cheapItems.map((object) => object.name);
console.log(cheapItems);
console.log("Produkter som skal settes ned i pris,", cheapItemNames.join(", "));

const nameOfAllProducts = products.map((object) => object.name);
console.log(nameOfAllProducts);
console.log(nameOfAllProducts.join(", "));

const clothingProducts = products
  .filter((product) => product.category === "clothing")
  .map((product) => product.name);
console.log(clothingProducts);

const highValueItems = products.filter((object) => object.price >= 1000);
const stringHVI = highValueItems.map((object) => object.name);
console.log(highValueItems);
console.log(stringHVI.join(", "));

const maximumProfitStoreValue = products.reduce(
  (acc, currVal) => acc + currVal.price,
  0
);
console.log(maximumProfitStoreValue);
