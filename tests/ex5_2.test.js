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