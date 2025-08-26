// Challenge Practice: Combine Conditions
// Task: Filter products that are in stock AND price < 800.
// Expected output:
// [
//   { name: "Tablet", price: 750, stock: 10 },
//   { name: "Monitor", price: 300, stock: 3 }
// ]

const products = [
  { name: "Laptop", price: 1000, stock: 5 },
  { name: "Phone", price: 500, stock: 0 },
  { name: "Tablet", price: 750, stock: 10 },
  { name: "Monitor", price: 300, stock: 3 }
];

// Your code here
const result = products.filter ((item) => {
  if ( item.price < 800 && item.stock > 0) {
    return `name: ${item.name}, price: ${item.price}, stock: ${item.stock}`;
  }
});
console.log (result);
