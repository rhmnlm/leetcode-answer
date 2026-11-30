/**
 * @param {number} n
 * @return {number}
 */
var digitFrequencyScore = function(n) {
    let sum = 0;

    while(n > 0){
        const m = n % 10;
        sum += m;
        n = (n - m)/10;
    }

    return sum;
};
