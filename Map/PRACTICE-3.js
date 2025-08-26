// Practice 3 – Extract Property
// Task: Use map() to extract just the names into a new array.
// Expected output: ["Alice", "Bob", "Charlie"]

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 20 }
];

// Your code here
const onlyName = users.map ((namess) => {
  return namess.name;
});
console.log (onlyName);