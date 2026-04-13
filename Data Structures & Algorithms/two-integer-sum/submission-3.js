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
        for(let i = 0; i<nums.length;i++){
            const diff = target-nums[i]
            if(myMap.has(diff)){
                return [myMap.get(diff),i]
            }
            myMap.set(nums[i],i);
            console.log(myMap)
        }
    }
}
