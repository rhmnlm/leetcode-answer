/**
 * @param {number[]} rec1
 * @param {number[]} rec2
 * @return {boolean}
 */
var isRectangleOverlap = function(rec1, rec2) {
    if(rec2[2] <= rec1[0]) return false;
    if(rec1[2] <= rec2[0]) return false;
    if(rec2[1] >= rec1[3]) return false;
    if(rec1[1] >= rec2[3]) return false;
    return true;
};

// x1, y1 = bottom left.
// x2, y2 = top right
// x1, y2 = top left
// x2, y1 = bottom right
