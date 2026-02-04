// function countGreaterThanFive(arr) { 
//     let count = 0;

//     arr.forEach(function(each) {
//         if (each > 5) {
//             count++;
//         }
//     });

//     return count;
// }
// console.log(countGreaterThanFive([1, 6, 3, 8, 5, 10]));

// function sumOddForEach(arr) {
//      let sum=0;
//      arr.forEach(function(each) {
//          if (each % 2 !== 0) {
//              sum += each;
//          }
//      });
//      return sum;
//  }

function countStrings(arr) { 
    let count = 0;

    arr.forEach(value => {
        if (typeof value === 'string') {
            count++;
        }
    });

    return count;
}
