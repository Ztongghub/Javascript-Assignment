// Challenge – Nested Mapping
// Task: Use map() to return an array of average scores for each student.
// Expected output: [90, 83.33...]

const students = [
  { name: "Alice", scores: [80, 90, 100] },
  { name: "Bob", scores: [70, 85, 95] }
];

// Your code here
const Avr = students.map ((Average) => {
  let average = 0
  for ( let i = 0; i < Average.scores.length; i++) 
    average += Average.scores[i];
  return  average/ 3;
});

console.log (Avr);