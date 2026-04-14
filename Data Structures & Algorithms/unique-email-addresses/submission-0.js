class Solution {
    /**
     * @param {string[]} emails
     * @return {number}
     */
    numUniqueEmails(emails) {
        
        const uniqueEmails = new Set();

        for(let i = 0; i<emails.length; i++){
            // clean email
            const nameAndDomain = emails[i].split("@")
            const name = nameAndDomain[0];
            const domain = nameAndDomain[1]
            
            let startEmailName = 0;
            let cleanEmailName = ""

            while (startEmailName<name.length){
                if (name[startEmailName] === "+"){
                    break;
                }

                if( name[startEmailName] !== "." ){
                    cleanEmailName= cleanEmailName + name[startEmailName];
                }
                startEmailName++;
            }

            const cleanEmail = `${cleanEmailName}@${domain}`

            uniqueEmails.add(cleanEmail)
        }
        return uniqueEmails.size






    }
}
