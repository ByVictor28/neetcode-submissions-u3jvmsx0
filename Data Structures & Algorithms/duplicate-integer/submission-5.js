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
        // [1:1]
        // [2:1]
        // [3:2]

        let numsHashMaps = new Map();
        let repeatedArray = false;
        for(let i=0;i<nums.length;i++){
            if (numsHashMaps.has(nums[i])){
                repeatedArray = true;
            }
            numsHashMaps.set(nums[i],1)
        }
        return repeatedArray
    }
}
