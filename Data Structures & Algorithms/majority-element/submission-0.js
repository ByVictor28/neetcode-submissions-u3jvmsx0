class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {

        const countDifferentNumbers = new Map();
        let majorityElement = 0;
        let majorityElementCount = 0;

        for(let i=0;i<nums.length;i++){
            const current = nums[i];
            if(countDifferentNumbers.has(current)){
                const count = countDifferentNumbers.get(current);
                let sum = count + 1;

                countDifferentNumbers.set(current, sum)
            }else{
                countDifferentNumbers.set(current, 1)
            }
        }

        for(const [key,value] of countDifferentNumbers.entries()){
            if (value > majorityElementCount){
                majorityElement = key;
                majorityElementCount = value
            }
        }

        console.log(majorityElement)
        return majorityElement

    }
}
