const findTheOldest = function(array) {
    array.sort((personA, personB) => {
        return (personA.yearOfDeath - personA.yearOfBirth) > (personB.yearOfDeath - personB.yearOfBirth) ? -1 : 1;
    });
    return array[0];
};

// Do not edit below this line
module.exports = findTheOldest;
