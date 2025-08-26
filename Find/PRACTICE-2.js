// Practice 2 – Find a String
// Task: Find the first fruit that starts with the letter 'c'.
// Expected Output: cherry
// Hint: Use startsWith to find the fruit's name starting letter

// Your code here
const fruits = ['apple', 'banana', 'cherry', 'date'];

const found = fruits.find ((element) => {
    return element > 'c';
});

const foundsss = fruits.find (x => x[0] ==='c')
console.log (found);
console.log (foundsss);
