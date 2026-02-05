function maxOfAll(...nums) {
    let result=0
    for(i=0;i<nums.length;i++){
        if(nums[i]>nums){
            result= nums[i]
        }else{
            i++;
        }
    }
    return result
 }
 console.log(maxOfAll(3, 7, 2, 9, 4));
