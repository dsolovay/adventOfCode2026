import { open } from 'fs/promises'; 
import path from 'path';


export function product(array) {
    return array.reduce((acc, cur) => acc * cur, 1);
}

export function counter(input) {
    
    let output = input.reduce(
        (accumulator, currentValue) => accumulator.set(currentValue, (accumulator.get(currentValue)?? 0) + 1),
        new Map()
    ); 
    
    return output;
}

export function top(count, map) {
    return map.entries().toArray().sort((a,b)=> map.get(b[0]) - map.get(a[0])).slice(0,count).map(e => e[0]);   
}

export async function reader(fileName) {
     

    const arr = []; 
    const fullPath = path.join(import.meta.dirname, fileName);
    return await (async () => {
        const file = await open(fullPath);
        for await (const line of file.readLines())
        {
            if (line.length>0) {
                arr.push(parseInt(line));
            }
           
        }
        await file.close();
        return arr;
    })();
    
}

export async function runFull(fileName) {
    return product(top(3,counter(await reader(fileName))));
}