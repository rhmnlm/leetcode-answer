/**
 * @param {number[][]} image
 * @return {number[][]}
 */
var flipAndInvertImage = function(image) {
    const ans = [];

    for(const arr of image){
        const _arr = [];
        while(arr.length>0){
            let a = arr.pop();
            if(a == 0) _arr.push(1);
            if(a == 1) _arr.push(0);
        }
        ans.push(_arr);
    }

    return ans;
};
