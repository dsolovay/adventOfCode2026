import { describe, expect } from "vitest";
import { getKeys } from "../ex5_1";
import { doNumber, doSet } from "../ex5_2"



// Rereading, combinations are not bounded. We need to bound
// using 4 digit limit.
 
// Ideas:
// - When a number is hit, we can stop, because we have explored the path.
// - For each found number, we can record results for each key and add to the set.
// - When a key maxes, we should record number and key in dead list.
// -  Example 1111, [1] is dead end.
/*
Lets' take [1], [2], [3]
We get 1, 2, 3, 11, 12, 13, 21, 22, 23 .... 1111, 1112 ... 3333

We monitor three sets:
- live numbers
- dead paths
- dead numbers

This data structure should work:
Map of number to key/result.
When every result is a known number, the number is dead.
When all known numbers are dead, stop.

So, with [1], [2], [*3]

We'd have 
{0 => (1, 1), (2, 2), (*3, 0)} Add 1 and 2 to live list. Add 0 to dead list.. 
{1 => (1, 11), (2, 12), (*3, 3) } Add 11, 12, 3 to live list. Add 1 to dead list.
....
{8888 => (1, 8888), (2 => 8888), (*3 => 8888)} No new live numbers.  Done.
At end, sum dead numbers.

The key is to track numbers, not button strokes. 
When every found number + every available button his a known result we are done.


Next: Devide this algorithim up into testable methods.
*/

// To do:
// doNumber(number, keys, limit) => (results)

describe("doNumber", () => {
    it("(number:500, keys: ['[1]','[*2]','[*100]'], limt: 9999)=>[5001,1000,500]", () =>{
        let keys = ['[1]','[*2]','[*100]'];
        let result = doNumber(500, keys, 9999);
        expect(result.length).toBe(keys.length);
        expect(result[0]).toBe(5001);
        expect(result[1]).toBe(1000);
        expect(result[2]).toBe(500);
    });
});

describe("doSet", () => {
    it("(keys:['[8]','[9]'], limit: 100) => 8+9+88+89+98+99 = 391)", () => {
        let limit = 100;
        expect(doSet("[8] [9]", limit)).toBe(391);
    }
    );

    it("(keys:[[9] [*9] [/2] [1->9] [oct] [bksp]], limit: 9999) => 35332647)", () => {
        let keyString = "[9] [*9] [/2] [1->9] [oct] [bksp]";

        let keys = getKeys(keyString);
        let limit = 9999;
        expect(doSet(keyString, limit)).toBe(35332647);
    }
    );
// doSet(keys, limit):
//  Start at 0.
//    Track set of all results, all process numbers
//    When results includes all processed, sum results and return.
});
