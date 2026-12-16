export function getKeys(input) {
    return input.split(" ");
}

export function doKey(key, value) {
    let keyPattern = /^\[(\D?)(\d+)\]$/
    let replacePattern = /^\[(\d+)->(\d+)\]$/
    let keyMatch = keyPattern.exec(key);
    console.log(keyMatch);
    if (keyMatch) {
        let keyValue = keyMatch[2]
        console.log("keyValue", keyValue);
        console.log("keyMatch[1]", keyMatch[1]);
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