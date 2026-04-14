class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    maxDifference(s) {

        const myMap = new Map();
        let maxOddFrequency = 0;
        let maxEvenFrequency = 9999999;

        for ( let i = 0; i<s.length; i++){
            const current = s[i];

            myMap.set(current, (myMap.get(current)||0) + 1)
            console.log(myMap)
        }

        for (let [key, value] of myMap){
            if(value%2!==0 && value>maxOddFrequency){
                maxOddFrequency = value;
            }
            if(value%2===0 && value < maxEvenFrequency){
                maxEvenFrequency = value;
            }
        }

        console.log(maxOddFrequency,maxEvenFrequency)
        const res = (maxOddFrequency-maxEvenFrequency)
        console.log(res)
        return res
    }
}
