const nums = [1, 2, 3, 4, 5, 6, 7, 8];
const even =[]
const odd =[]
for (let i=0;i<nums.length;i++){
    if(nums[i]%2==0){
        even.push(nums[i]);
    }else{
        odd.push(nums[i]);
    }
}