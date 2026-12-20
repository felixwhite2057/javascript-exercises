const removeFromArray = function(array, removed) {
    const newArray = [];

    array.forEach(item => {
        if (item !== removed) {
            newArray.push(item)
        }
    }) 
    
    return newArray;
};

// Do not edit below this line
module.exports = removeFromArray;
