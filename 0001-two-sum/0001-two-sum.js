/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
   const prevHash ={}
   for(let i = 0 ;i<nums.length ;i++){
    const diff= target-nums[i]
    if(diff in prevHash){
        return [prevHash[diff] , i]
    }
   prevHash[nums[i]] = i;
   }
};