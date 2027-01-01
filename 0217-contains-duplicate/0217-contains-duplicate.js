/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    /*
    *In this have to check the elements appear twice and return true 
     Approach 1 nested loop and check but 0n^2
     Approach 2 create Map and compare against it to have the duplicate if it return true or false
    
     */
     const sets = new Map()
     for(let i=0 ; i< nums.length ;i++){
        if(sets.has(nums[i])){
            return true
        }
        sets.set(nums[i])
     }
     return false
};