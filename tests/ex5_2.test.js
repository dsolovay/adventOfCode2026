import { getAllCombinations } from "../ex5_2"

describe("getAllCombinations", () => {

    let keys = ["[1]", "[2]", "[3]", "[4]"];
    let combinations = getAllCombinations(keys);
   // console.log("combinations", combiations)

    it("returns all singles", () => {
        expect(combinations).toContainEqual(["[1]"]);
        expect(combinations).toContainEqual(["[2]"]);
        expect(combinations).toContainEqual(["[3]"]);

    });
    console.log(combinations);

    it("returns 2 count arrays", () => {
        expect(combinations).toContainEqual(["[1]", "[1]"]);
        expect(combinations).toContainEqual(["[2]", "[1]"]);        
        expect(combinations).toContainEqual(["[1]", "[2]"]);
    })

    it("returns 3 count arrays", () => {
        expect(combinations).toContainEqual(["[1]", "[1]", "[1]"]);
        expect(combinations).toContainEqual(["[2]", "[1]", "[3]"]);
        expect(combinations).toContainEqual(["[1]", "[2]", "[1]"]);
    })

    it("returns 4 count arrays", () => {
        expect(combinations).toContainEqual(["[1]", "[1]", "[1]", "[1]"]);
        expect(combinations).toContainEqual(["[2]", "[1]", "[3]", "[4]"]);
        expect(combinations).toContainEqual(["[1]", "[2]", "[1]", "[3]"]);
    })

    it("max length is 4", ()=> {
        let maxLength = 0;
        for (let e = 0; e < combinations.length; e++) {
            if (combinations[e].length > maxLength) {
                maxLength = combinations[e].length;
            }
        }
        expect(maxLength).toBe(4);
    } )
})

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
*/
