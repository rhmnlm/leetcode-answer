/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    const stack = [];

    for(const char of s){
        if(stack.length > 0){
            const last = stack[stack.length - 1];
            const diff = Math.abs(last.charCodeAt(0) - char.charCodeAt(0));
            if(diff == 1 || diff == 25){
                stack.pop();
                continue;
            }
        }
        stack.push(char);
    }

    return stack.join('');
};
