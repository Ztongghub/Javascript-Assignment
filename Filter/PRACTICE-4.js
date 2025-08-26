// Practice 4: Filter Objects by Property
// Task: Filter the users who are active.
// Expected output:
// [
//   { name: "Alice", active: true },
//   { name: "Charlie", active: true }
// ]

const users = [
  { name: "Alice", active: true },
  { name: "Bob", active: false },
  { name: "Charlie", active: true }
];

// Your code here
const result = users.filter((names) => {
  if (names.active === true) {
    return `name: ${names.name}, active: ${names.active}`;
  }
});

console.log (result);