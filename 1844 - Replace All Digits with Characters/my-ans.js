/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
  for(let i = 1; i < s.length; i+=2){
    s = s.substring(0, i) + shift(s[i-1], s[i]) + s.substring(i+1);
  }

  return s;
};

function shift(c, d){
    let l = c.charCodeAt(0) + Number(d);
    return String.fromCharCode(l);
}
