import { doKey, getKeys } from "./ex5_1";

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