export function getKeys(input) {
    return input.split(" ");
}

export function doKey(key, value) {
    let keyPattern = /^\[(\D?)(\d+)\]$/
    let replacePattern = /^\[(\d+)->(\d+)\]$/
    let keyMatch = keyPattern.exec(key);
    if (keyMatch) {
        let keyValue = keyMatch[2]
        switch (keyMatch[1]) {
            case "":
                if (value === 0) {
                    return parseInt(keyValue);
                }
                else {
                    return parseInt(value + keyValue);
                };


            case "*":
                return value * parseInt(keyValue);

            case "/":
                return Math.floor(value / parseInt(keyValue));
        }
    }  
    let replaceMatch = replacePattern.exec(key);
    if (replaceMatch !== null) {
        return parseInt((value + "").replaceAll(replaceMatch[1], replaceMatch[2]));
    }

    if (key === '[oct]'){
        return parseInt(value.toString(8));
    }

    if (key === '[bksp]') {
        let len = value.toString().length;
        return len > 1 ?
            parseInt(value.toString().substring(0, len - 1)) : 0;
    }
    return value;
}

export function getCombinations(input) {
     

    // save 1s. Then take all previous, and for each, add all items.
    // Repeat until length hit
    // iterate though lengths
    // iterate throug items (nested to length depth)
    let outer = [];
    
    // Add singles
    for (let i = 0; i<input.length; i++) {
        outer.push([input[i]]);
    }

    

    // Add doubles
    for (let i = 0; i<input.length; i++) {
        for (let j = 0; j<input.length; j++) {
            outer.push([input[i], input[j]]);
        }
    }

    // Add triples
    for (let i = 0; i<input.length; i++) {
        for (let j = 0; j<input.length; j++) {
            for (let k = 0; k<input.length; k++) {
                outer.push([input[i], input[j], input[k]]);
            }
        }
    }
    return outer;
}

export function doCombination(input) {
    let key;
    let value = 0;
    while (key = input.shift()) {
        value = doKey(key, value);
    }
    return value;
}

export function getKeySetTotal(input) {
    let keys = getKeys(input);
    let set = new Set();
    let combinations = getCombinations(keys);
    for (let c of combinations) {
        let s = doCombination(c);
        set.add(s);
    }
    let total = 0;
    for (let m of set.keys()) {
        total += m;
    }
    return total;
}