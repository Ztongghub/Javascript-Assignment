// Practice 1: Basic Number Search
// Task: Find the first number greater than 20
// Expected Output: 130

const numbers = [5, 12, 8, 130, 44];

// Your code here
const found = numbers.find ((element) => {
    return element > 20
});

const founds = numbers.find (x =>x >20);

console.log (found);
console.log (founds);
