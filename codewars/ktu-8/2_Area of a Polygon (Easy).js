/*
Write the function polygonArea(A,B,C,D) that finds the area of polygons of this type:

alt text

Assume D always equals B/2.
Assume the angles formed by AB and BC are right angles.

*/

// Solution

function polygonArea(A,B,C,D){
    return (A * (B/2)) + (C * D);
}

console.log(polygonArea(2, 4, 4, 2)); // 12