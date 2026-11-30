function createPricesMap(products, prices){
    const pricesMap = {};

    for(let i = 0; i < products.length; i++){
        pricesMap[products[i]] = prices[i];
    }

    return pricesMap;
}

/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
var Cashier = function(n, discount, products, prices) {
    this.count = 0;
    this.custN = n;
    this.discount = discount;
    this.pricesMap = createPricesMap(products, prices);
};

Cashier.prototype.isDiscounted = function(customerNum){
    return customerNum % this.custN === 0;
}

/** 
 * @param {number[]} product 
 * @param {number[]} amount
 * @return {number}
 */
Cashier.prototype.getBill = function(product, amount) {
    this.count++;
    let sum = 0;

    for(let i=0; i < product.length; i++){
        sum+= this.pricesMap[product[i]] * amount[i]
    }

    if(this.isDiscounted(this.count)) return sum * ((100 - this.discount) / 100);
    return sum;
};

/** 
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */
