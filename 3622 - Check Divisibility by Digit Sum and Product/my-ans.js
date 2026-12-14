/**
 * @param {number} n
 * @return {boolean}
 */
var checkDivisibility = function(n) {
    // console.log(n%10)
    return n % (sumRollOver(n) + prodRollOver(n)) === 0;
};

function sumRollOver(n){
    let sum = 0;
    while(n > 0){
        sum+= n % 10;
        n -= (n%10);
        n = n / 10;
    }

    return sum;
}

function prodRollOver(n){
    let prod = 1;
    while(n > 0){
        prod*= n % 10;
        n -= (n%10);
        n = n / 10;
    }
    return prod
}
