class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        // brute force
        // for(let i = 0; i<nums.length;i++){
        //     for(let j = i+1; j<nums.length;j++){
        //         if (target - nums[i]=== nums[j]){
        //             console.log(`${i},${j}`)
        //             return [i,j]
        //         }
        //     }
        // }

        // using maps
        const myMap = new Map();
        

        for(let i=0;i<nums.length;i++){
            const currentNumber = nums[i];
            const targetMinusNumberDiff = target - currentNumber;
            if(myMap.has(targetMinusNumberDiff)){
                return [myMap.get(targetMinusNumberDiff),i]
            }
            myMap.set(currentNumber,i)
        }

        
        
    }
}
