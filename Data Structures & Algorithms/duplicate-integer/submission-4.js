class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        // using set javascript
        // const uniqueNumsArray = new Set([...nums])
        // return uniqueNumsArray.size != nums.length

        // using map
        const myMap = new Map();

        for(let i = 0; i<nums.length; i++){
            const currentNum = nums[i]
            if(myMap.has(currentNum)){
                return true
            }
            myMap.set(currentNum,1)
        }

        return false
    }
}
