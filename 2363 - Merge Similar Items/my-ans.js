/**
 * @param {number[][]} items1
 * @param {number[][]} items2
 * @return {number[][]}
 */
var mergeSimilarItems = function(items1, items2) {
    const tmp = new Array(1000).fill(false);
    const ans = [];

    for(const item of items1){
        if(!tmp[item[0]]){
            tmp[item[0]] = [item[0],item[1]];
        } else {
            tmp[item[0]][1] += item[1];
        }
    }

    for(const item of items2){
        if(!tmp[item[0]]){
            tmp[item[0]] = [item[0],item[1]];
        } else {
            tmp[item[0]][1] += item[1];
        }
    }

    for(const t of tmp){
        if(t) ans.push(t);
    }

    return ans;
};
