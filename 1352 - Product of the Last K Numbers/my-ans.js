
/**
[3, 0 , 2, 5, 4]
[]
 */

var ProductOfNumbers = function() {
 this.stack = [];   
};

/** 
 * @param {number} num
 * @return {void}
 */
ProductOfNumbers.prototype.add = function(num) {
    this.stack.push(num);
};

/** 
 * @param {number} k
 * @return {number}
 */
ProductOfNumbers.prototype.getProduct = function(k) {
    if(k > this.stack.length){
        k = 0;
    } else {
        k = this.stack.length - k;
    };
    let prod = 1;
    for(let i = this.stack.length - 1; i>=k; i--){
        prod*= this.stack[i];
    }

    return prod;
};

/** 
 * Your ProductOfNumbers object will be instantiated and called as such:
 * var obj = new ProductOfNumbers()
 * obj.add(num)
 * var param_2 = obj.getProduct(k)
 */
