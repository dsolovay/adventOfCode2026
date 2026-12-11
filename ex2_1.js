import { open } from 'fs/promises'; 
import path from 'path';

export function doStep(currentPos, nextStep) {
    if (currentPos < 0) throw "Invalid currentPos";
    if (nextStep != 'r' &&
        nextStep != 'o' &&
        nextStep != 'y' &&
        nextStep != 'g' &&
        nextStep != 'b' && 
        nextStep != 'v') throw "Invalid nextStep";
    
    do {
        currentPos++
    } while (getWaypoint(currentPos) != nextStep)
    
    return currentPos;

}

export function doSteps(input) {
    let currentPos = 0;
    for (let i = 0; i < input.length; i++) {
        currentPos = doStep(currentPos, input.charAt(i))
    }
    return currentPos;
}

export function getWaypoint(index) {
    let modulus_5 = index % 6;
    switch (modulus_5) {
        case 0:
            return 'r';
        case 1:
            return 'o';
        case 2:
            return 'y';
        case 3:
            return 'g';
        case 4:
            return 'b';
        case 5:
            return 'v';
    }
}

export async function reader(fileName) {
    const fullPath = path.join(import.meta.dirname, fileName);
    const file = await open(fullPath);
    const data = await file.readFile({encoding:'utf8'});
    await file.close();
    return data.trim();
}