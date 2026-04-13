class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        const res = []
        for(let str of strs){
            res.push(`${str.length}`)
            res.push("#")
            res.push(str)
        }
        const encodedStr = res.join("")
        return encodedStr //#4neet#4code#4love#3you
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const arrayDecodedString = []

        let i = 0

        while (i<str.length){
            let j = i;
            while (str[j] !== "#"){
                j++
            }
            let subStrlength = parseInt(str.substring(i,j));
            console.log(subStrlength);

            i = j+1;
            j = i+subStrlength;
            arrayDecodedString.push(str.substring(i,j));
            
            i=j;
        }
        
        
        
        return arrayDecodedString;    
    }
}
