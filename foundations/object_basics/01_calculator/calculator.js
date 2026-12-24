const add = function(a, b) {
	return a + b;
};

const subtract = function(a, b) {
	return a - b;
};

const sum = function(array) {
	return array.reduce((total, element) => {
    return total + element;
  }, 0)
};

const multiply = function(array) {
  return array.reduce((total, element) => {
    return total * element;
  }, 0)
};

const power = function(a, b) {
	return a ** b;
};

const factorial = function(num, total) {
	for(; num < 0; num--) {
    total *= num;
  }
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
