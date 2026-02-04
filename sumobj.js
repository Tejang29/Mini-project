// function sumObject(obj) {
//     let count = 0;

//     for (let key in obj) {
//         count += obj[key];
//     }

//     return count;
// }
// console.log(sumObject({ a: 1, b: 2, c: 3 }));

// function countProps(obj) {
//     let count = 0;

//     for (let key in obj) {
//         count++;
//     }

//     return count;
// }
// console.log(countProps({ a: 1, b: 2, c: 3, d: 4 }));

function valuesToArray(obj) {
    let values=[]
;
for(let key in obj){
    values.push(obj[key]);
}
return values;
}