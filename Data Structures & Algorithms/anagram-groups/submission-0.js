class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const myAnnagrams = []
        const myMap = new Map()
        
        for(let i = 0;i<strs.length;i++){
            const orderedAnnamgram = strs[i].split("").sort().join("");
            if (myMap.has(orderedAnnamgram)){
                myMap.set(orderedAnnamgram,[...myMap.get(orderedAnnamgram),strs[i]])
            }else{
                myMap.set(orderedAnnamgram,[strs[i]])
            }
        }

        for(let [key,value] of myMap){
            myAnnagrams.push(value)
        }
        return myAnnagrams

    }
}
