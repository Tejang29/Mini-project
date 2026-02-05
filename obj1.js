// function sumObjectValues(obj) {
//     let sum=0;
//     for(let key in obj){
//         sum +=obj[key]
//     }
//     return sum;
//  }
//  console.log(sumObjectValues({ a: 5, b: 10, c: 15 }));

function countObjectKeys(obj) { 
    let count=0;
    for(let key in obj){
        // for(let i=0;i<key.length;i++){
        count++;    
        // }
    }
    return count
}
console.log(countObjectKeys({ x: 1, y: 2, z: 3 }));
