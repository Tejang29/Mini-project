const nums = [1, 2, 3, 4, 5, 6, 7, 8];
const result={
    even:[],
    odd:[]
}
for (let i=0;i<nums.length;i++){
    if(nums[i]%2==0){
        result.even.push(nums[i])
    }else{
       result.odd.push(nums[i]);
    }
}
console.log(result);