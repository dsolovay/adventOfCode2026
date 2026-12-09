import {describe, it, expect } from 'vitest'
import {product, counter, top, reader, runFull} from '../ex1_1.js'

describe('product', () => {
    it('should multiply three numbers' , () => {
         
        expect(product([2, 3, 4])).toBe(24);
    })
})

describe('counter', () => {
    it('should count occurrences of numbers in an array', () => {
        const arr = [1, 2, 3, 1];
        const counted = counter(arr);
        expect(counted.get(1)).toBe(2);
        expect( counted.get(2)).toBe(1);
        expect( counted.get(3)).toBe(1);
        expect( counted.get(4)).toBeUndefined();
    }
    )})

describe('top', () => {
    it('should pick top X values', () => {
    const map = new Map()
    map.set(10,5);
    map.set(3,4);
    map.set(12,7);
    map.set(90,1); 
    const result = top(3, map)
    expect(result).toStrictEqual([12,10,3]);
    })});

describe('reader', () => {
    it('reads sample input', async() => {
        const data =  await reader('./data/ex1_1_sample.txt');
        expect(data[0]).toBe(57);
        expect(data[data.length - 1]).toBe(76);
    })
});

describe('integration tests', () => {
    
    it('should produce documented output', () => {
        const arr = [57,
            57,
            55,
            57,
            76,
            78,
            57,
            45,
            43,
            78,
            43,
            76,
            43,
            78,
            57,
            45,
            57,
            76,
            43,
            43,
            76];
        expect(product(top(3, counter(arr)))).toBe(186276);
    })});

    it("should return correct value from file system", async () => {
        expect(product(top(3, counter(await reader("./data/ex1_1_sample.txt"))))).toBe(186276);
    });

    it("should return correct value from file system with wrapper command", async () => {
        expect(await runFull("./data/ex1_1_sample.txt")).toBe(186276);
    });


   