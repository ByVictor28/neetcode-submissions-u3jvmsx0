class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false

        const myMapS = new Map();
        const myMapT = new Map();

        const mySArray= s.split("");
        const myTArray= t.split("");

        for(let i = 0; i<mySArray.length;i++){
            const pointer = mySArray[i]
            if(myMapS.has(pointer)){
               myMapS.set(pointer,myMapS.get(pointer)+1) 
            }else{
                myMapS.set(pointer,1) 
            }
        }

        for(let i = 0; i<myTArray.length;i++){
            const pointer = myTArray[i]
            if(myMapS.has(pointer)){
               myMapS.set(pointer,myMapS.get(pointer)-1) 
            }
        }

        for(const value of myMapS.values()){
            if (value !== 0){
                return false
            }
        }
        return true

    }
}
