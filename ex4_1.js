export function getInstructionCount(input) {
    return getOptimized(input).length;
}

export function isValid(steps, answer) {
    if (steps.length === 0) return false;

    for (let i = 0; i < answer.length; i++) {
        if (answer[i] === '?') continue;
        if (steps.length > i) {
            if (steps[i] !== answer[i]) {
                return false;
            }
        } else {
            if (steps[i % steps.length] !== answer[i]) {
                return false;
            }
        }
    }
    return true;
}

export function doList(data) {
    let total = 0;
    for (let line of data.split("\n")) {
        if (line.trim() === "") continue;
        total += getInstructionCount(line);
    }
    return total;
}

export function getOptimized(input) {
     
    for (let r = 1; r <= input.length; r++) {
        let response = [];
        for (let i = 0; i < r; i++) {
             let m = getModulo(i, r, input);
             if (m !== null) {
                response.push(m);
                if(isValid(response.join(""), input)) {
                    return response.join("");
                }
             }
             else {
                continue;
             }
        }
    }
}

// 012 346 789
export function getModulo(pos, len, input) {
    let response;
    
    for (let i = pos; i < input.length; i += len) {
        if (response === undefined || response === '?') {
            response = input[i];
        } else if (input[i] !== '?' && input[i] !== response) {
            return null;
        }            
    }
    return response;
}