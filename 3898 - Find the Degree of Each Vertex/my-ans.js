/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var findDegrees = function(matrix) {
    return matrix.map((item) => item.reduce((acc, curr) => acc + curr, 0))
};
