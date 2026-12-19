export function getAllCombinations(input) {
    let returnSet = [];
    let lastIter = [];

    for (let i = 0; i < input.length; i++) {
        let currentIter = [];
        if (lastIter.length === 0) {
            for (let e of input.entries()) {
                //console.log("e", e);
                currentIter.push([e[1]]);
            }
        } else {

            for (let e = 0; e < lastIter.length; e++) {
                for (let f = 0; f < input.length; f++) {
                    let currentElement = [];
                   
                        for (let h = 0; h < lastIter[e].length; h++) {
                            currentElement.push(lastIter[e][h])
                        }
                    
                    currentElement.push(input[f]);
                    currentIter.push(currentElement);
                }
            }

        }
        for (let e of currentIter.values()) {
            returnSet.push(e);
        }
        lastIter = currentIter;
    }

    return returnSet;

}