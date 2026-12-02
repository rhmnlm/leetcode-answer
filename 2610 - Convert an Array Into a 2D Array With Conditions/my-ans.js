var findMatrix = function(nums) {
    const freq = new Map();
    const ans = [];

    for (const num of nums) {
        const row = freq.get(num) ?? 0;

        if (!ans[row]) {
            ans[row] = [];
        }

        ans[row].push(num);
        freq.set(num, row + 1);
    }

    return ans;
};
