
function multiply(a, b) {
a * b;  // BUG: Missing return statement!
}

console.log(multiply(5, 10));  // Should print 50, but prints undefined

