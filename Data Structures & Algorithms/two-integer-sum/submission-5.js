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
        // [{3:0},{4:1}]
        // [{4:0},{5:1},{}]
        

       const myMap = new Map();

       for(let i = 0;i<nums.length;i++){
            const pointer = nums[i];
            const diff = target - pointer

            if(myMap.has(diff)){
                return [myMap.get(diff),i]
            }else{
                myMap.set(pointer,i)
            }
        }
    }
}
