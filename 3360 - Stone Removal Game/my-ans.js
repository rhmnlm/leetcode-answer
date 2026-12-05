/**
 * @param {number} n
 * @return {boolean}
 */
var canAliceWin = function(n) {
    let AliceTurn = true;
    let count = 10;
    while(n >= count){
        n -= count;
        count--;
        AliceTurn = !AliceTurn;
    }
    return !AliceTurn;
};
