import { doKey, getKeys } from "./ex5_1";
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

export function doNumber(number, keys, limit) {
    let result = [];
    for (let i = 0; i < keys.length; i++) {
        let keyResult = doKey(keys[i], number);
        result.push(keyResult <= limit ? keyResult : number);
    }
    return result;
}

export function doSet(keyString, limit) {
    let keys = getKeys(keyString);
    let found = new Set();
    let done = new Set();
    found.add(0);
    while (true) {
        if (found.difference(done).size === 0) {
            break;
        }
        let n = found.difference(done).values().next().value;
        let results = doNumber(n, keys, limit);
        for (let i=0; i < results.length; i++) {
            found.add(results[i]);
        }
        done.add(n);
    }
    let total = 0;
    for (let i of found) {
        total += i;
    }
    return total;
}