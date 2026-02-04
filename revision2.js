// function sumArray(arr) {
//     let total=0;
//     for(let i=0; i<arr.length; i++){
//         total +=arr[i]
//     }
//     return total;
//  }


// function countGreaterThanTen(arr) {
//     let count=0;
//     for(let i=0; i<arr.length; i++){
//         if(arr[i]>10){
//             count++;
//         }
//     }
//     return count;
//  }

//  function getEvenNumbers(arr) { 
//     let count=[];
//     for(let i=0; i<arr.length; i++){
//         if(arr[i]%2===0){
//             count.push(arr[i])
//         }
//     }
//     return count
//  }


function sumEvenNumbers(arr) {
    let result=0;
    for(let i=0; i<arr.length; i++){
        if(arr[i]%2===0){
            result +=arr[i];
        }
    }
    return result ;
 }

