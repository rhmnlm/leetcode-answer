/**
 * @param {string} sentence
 * @return {string}
 */
var toGoatLatin = function(sentence) {
    const words = sentence.split(" ")
    let a = "a";
    let ans = "";

    const vowels = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']);

    for(const word of words){
        if(ans !== "") ans+= " ";

        if(vowels.has(word[0])){
            ans+= word + "ma";
        } else {
            ans += word.substring(1) + word[0] +  "ma";
        }

        ans+=a;
        a+="a";
    }

    return ans;
};
