// Practice 5 – Boolean Transformation
// Task: Use map() to return an array of booleans showing whether each person is an adult (age ≥ 18).
// Expected output: [false, true, true, false]

const ages = [12, 18, 25, 16];

// Your code here
const AdultOrNot = ages.map ((adult_age) => {
    return (adult_age >= 18) ? "true" : "false";
});

console.log (AdultOrNot);