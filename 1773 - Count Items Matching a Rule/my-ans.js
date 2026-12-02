/**
 * @param {string[][]} items
 * @param {string} ruleKey
 * @param {string} ruleValue
 * @return {number}
 */
var countMatches = function(items, ruleKey, ruleValue) {
    const ruleMap = {"type": 0, "color": 1, "name": 2}

    const index = ruleMap[ruleKey];

    let ans = 0;

    for(const item of items){
        if(item[index] == ruleValue) ans++;
    }

    return ans;
};
