// function countEven(arr) {
//     let count=0;
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]%2==0){
//             count++;
//     }}
//     return count;
//  }
// console.log(countEven([1,2,3,4,5,6]));

function sumPositive(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 0) {
            sum += arr[i];
        }
    }

    return sum;
}
console.log(sumPositive([-1, 2, -3, 4, 5, -6]));