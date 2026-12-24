const palindromes = function (string) {
    const trimmed = string.replace(" ", "").replace(",", "");
    return trimmed === trimmed.split("").reverse().join("");
};

// Do not edit below this line
module.exports = palindromes;
