class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const uniqueNumsArray = new Set([...nums])
        console.log(uniqueNumsArray.size)

        return uniqueNumsArray.size != nums.length
    }
}
