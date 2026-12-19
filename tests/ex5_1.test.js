import { describe, expect } from 'vitest';
import { getKeys, 
    doKey, getCombinations, doCombination, getKeySetTotal } from '../ex5_1.js'




describe("getKeys", () => {
    let keys = getKeys("[9] [*9] [/2] [1->9] [oct] [bksp]");
    it("returns six keys", () => {
        expect(keys.length).toBe(6);
        
    });
    it("returns [9]", () => {
        expect(keys[0]).toBe("[9]");
    })
    it("returns [bksp]", () => {
        expect(keys[5]).toBe("[bksp]");
    })
})

describe("doKey", () => {
    
    it("appends [1] to 0", () => {
        expect(doKey("[1]", 0)).toBe(1);
    });

    it("appends [2] to 1", () => {
        expect(doKey("[2]", 1)).toBe(12);
    });

    it("So, if the screen currently shows 0, pushing [3] once would change the value to 3, and pushing it a second time would change the value to 33.", () => {
        expect(doKey("[3]", doKey("[3]",0))).toBe(33);
    });

    it("If the screen currently shows 0, pushing [*11] once would leave the value as 0", () => {
        expect(doKey("[*11]", 0)).toBe(0);
    })
    it("if the screen currently shows 123, pushing [*11] would change the value to 1353.", () => {
        expect(doKey("[*11]", 123)).toBe(1353);
    })

    it(`[/A]: When pressed, divides the displayed value by A, 
        rounded down. If the screen currently shows 118, 
        pushing [/7] would change the value to 16; pushing [/7]
        again would change the value to 2.`, () => {
        expect(doKey("[/7]", 118)).toBe(16);
        expect(doKey("[/7]", doKey("[/7]", 118))).toBe(2);
    })
    
    it(`If the screen currently shows 101, 
        pushing [1->8] would change the value to 808. 
        If the screen currently shows 0, pushing [0->8] would \change the value to 8.`, () => {
        expect(doKey("[1->8]", 101)).toBe(808);
        expect(doKey("[0->8]", 0)).toBe(8);

    });

    it(`If the screen currently shows 123, pushing [oct] would change
         the value to 173; pushing [oct] a second time would change 
         the value to 255.`, () => {
            expect(doKey("[oct]", 123)).toBe(173);
            expect(doKey("[oct]", doKey("[oct]", 123))).toBe(255);

    });

    it(` If the screen currently shows 26, pushing [bksp] would 
        change the value to 2; pushing [bksp] a second time would 
        change the value to 0, and pushing [bksp] again would leave 
        the value as 0.`, ()=>{
            expect(doKey("[bksp]", 26)).toBe(2);
            expect(doKey("[bksp]", doKey("[bksp]", 26))).toBe(0);
            expect(doKey("[bksp]", 
                doKey("[bksp]", doKey("[bksp]", 26)))).toBe(0);
        })
})

describe("getCombinations", () => {
    let keys = ["[1]", "[2]", "[3]"];
    let combiations = getCombinations(keys);
    console.log("combinations", combiations)
    it("returns all singles", () => {
        expect(combiations).toContainEqual(["[1]"]);
        expect(combiations).toContainEqual(["[2]"]);
        expect(combiations).toContainEqual(["[3]"]);

    });

    it("returns 2 count arrays", () => {
        expect(combiations).toContainEqual(["[1]", "[1]"]);
        expect(combiations).toContainEqual(["[2]", "[1]"]);        
        expect(combiations).toContainEqual(["[1]", "[2]"]);
    })

    it("returns 3 count arrays", () => {
        expect(combiations).toContainEqual(["[1]", "[1]", "[1]"]);
        expect(combiations).toContainEqual(["[2]", "[1]", "[3]"]);        
        expect(combiations).toContainEqual(["[1]", "[2]", "[1]"]);
    })
});

describe("doCombination", () => {
    it("[1] [2] [*3] -> 36", () => {
        expect(doCombination(["[1]", "[2]", "[*3]"])).toBe(36);
    })
})

describe("getKeySetTotal", () => {
    it("[9] [*9] [/2] [1->9] [oct] [bksp] -> 4268", () => {
        expect(getKeySetTotal("[9] [*9] [/2] [1->9] [oct] [bksp]")).toBe(4268);
    });
})
