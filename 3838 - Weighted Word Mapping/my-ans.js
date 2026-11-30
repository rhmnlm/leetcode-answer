/**
 * @param {string[]} words
 * @param {number[]} weights
 * @return {string}
 */
var mapWordWeights = function(words, weights) {
    const reversedAlp = {0: 'z', 1: 'y', 2: 'x', 3:'w', 4:'v', 5:'u', 6:'t', 7:'s', 8:'r', 9:'q',
    10:'p', 11:'o', 12:'n', 13:'m', 14:'l', 15:'k', 16:'j', 17:'i', 18:'h', 19:'g', 20:'f', 21:'e',
    22:'d', 23:'c', 24:'b', 25:'a'};

    const alp = {'z':25, 'y':24, 'x':23, 'w':22, 'v':21, 'u':20, 't':19, 's':18, 'r':17, 'q':16,
    'p':15, 'o':14, 'n':13, 'm':12, 'l':11, 'k':10, 'j':9, 'i':8, 'h':7, 'g':6, 'f':5, 'e':4,
    'd':3, 'c':2, 'b':1, 'a':0};

    let ans = '';

    for(const word of words){
        sum = 0;
        for(const c of word){
            // console.log(c);
            sum+=weights[alp[c]];
        }
        // console.log(sum);
        sum = sum % 26;
        ans+=reversedAlp[sum];
    }

    return ans;
};
