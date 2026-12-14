import { expect } from "vitest";
import { removeNewLines } from "../ex4_2";
import { getInstructionCount, getOptimized } from "../ex4_1";

describe("removeNewLines", () => {
    it("handles simple case", () => {
        expect(removeNewLines(`abc
def`)).toBe("abcdef");
    })
})

describe("handles documented case", () => {
    let data = 
`rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r
`;
    it("leaves no spaces", () => {
            expect(removeNewLines(data).indexOf(' ')).toBe(-1);
        });
        it("returns documented value", () => {
            expect(getInstructionCount(removeNewLines(data))).toBe(16);
        })

    })

    
