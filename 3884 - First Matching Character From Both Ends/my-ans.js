/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function(s) {
    
    for(let i = 0; i < Math.ceil(s.length/2); i++){
        // console.log(s[i], s[s.length - i - 1])
        if(s[i] == s[s.length - i - 1]) return i;
    }

    return -1;
};
