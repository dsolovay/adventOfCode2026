import { product, counter, reader } from './ex1_1.js'

export function bottom(count, map) {
    return map.entries().toArray().sort((a,b)=> map.get(a[0]) - map.get(b[0])).slice(0,count).map(e => e[0]);   
}

export async function runFull(fileName) {
    return product(bottom(3,counter(await reader(fileName))));
}