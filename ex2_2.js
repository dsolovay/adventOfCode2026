import { doStep } from './ex2_1.js'

export function getFurthest(position, letters) {
    let longest = 0;
    let longestLetter;
    for ( let i = 0; i < letters.length; i++ ) {
        let distance = doStep(position, letters[i])
        if ( distance > longest ) {
            longest = distance;
            longestLetter = letters[i];
        }
    }
    return longestLetter;
}

export function getUnique(letters) {
    let set = new Set();
    for ( let i = 0; i < letters.length; i++ ) {
        set.add(letters[i])
    }
    let result = "";
    for (const element of set) {
        result += element;
         
    }
    return result;
    
}

export function removeLetter(letters, letter) {
    let index = letters.indexOf(letter);
    if (index === -1) {
        throw `'${letter} not found in '${letters}'`;
    }
    return letters.slice(0, index) + letters.slice(index + 1, letters.length);
}

export function doRearrangedTrip(letters) {
    let pos = 0;
    while (letters.length > 0) {
        let unique = getUnique(letters);
        let furthestLetter = getFurthest(pos, unique);
        pos = doStep(pos, furthestLetter)
        letters = removeLetter(letters, furthestLetter);
    }
    return pos;
}