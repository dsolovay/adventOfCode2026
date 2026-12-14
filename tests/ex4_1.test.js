import { describe } from "vitest";
import { getInstructionCount, isValid, doList, getOptimized, getModulo} from "../ex4_1";

describe("getInstructionCount", () => {
    it("returns 1 for all ?", () => {
        expect(getInstructionCount("???")).toBe(1);
    })

    it("returns 1 for single character", () => {
        expect(getInstructionCount("r")).toBe(1);
        expect(getInstructionCount("?r?")).toBe(1);
        expect(getInstructionCount("?r??r?")).toBe(1);
    });

    it("returns 2 for two characters at 0,1", () => {
        expect(getInstructionCount("ry")).toBe(2);
    });

    it("returns 2 for two chars at pos 1,2", () => {
        expect(getInstructionCount("?ry")).toBe(2);
    })

    it("handles documented case o??v???y", () => {
        expect(getInstructionCount("o??v???y")).toBe(5);
    })

    it("handles documented case ??bg?v??", () => { 
        expect(getInstructionCount("??bg?v??")).toBe(4);
    })
})

describe("isValid", () => {
    it("rbg,rpgrbgrbg => true", () => {
        expect(isValid("rbg", "rbgrbgrbg")).toBe(true);
    });

    it("rbg,rpgrbgrby => false", () => {
        expect(isValid("rbg", "rbgrbgrby")).toBe(false);
    })

    it("yr, ?ry??r => true", () => {
        expect(isValid("yr", "?ry??r")).toBe(true);
    })

    it("r, ????? => true", () => {
        expect(isValid("r", "?????")).toBe(true);
    })

})

describe("getOptimized", () => {
    it("?yr => ry", () => {
        expect(getOptimized("?yr")).toBe("ry");
    })

    it("?ry??r > yr", () => {
        expect(getOptimized("?ry??r")).toBe("yr");
    });
    it("???yry -> ry", () => {
        expect(getOptimized("???yry")).toBe("ry");
    });
    it("???ryo -> ryo", () => {
        expect(getOptimized("???ryo")).toBe("ryo");
    });
})

describe("getModulo(pos,len,input)", () => {
   
    it("0,2,?r?r??=>?", () => {
        expect(getModulo(0,2,"?r?r??")).toBe("?");
    })

    it("1,2,?r?r??=>r", () => {
        expect(getModulo(1,2,"?r?r??")).toBe("r");
    })

    it("0,3,??ry????=>y", () => {
        expect(getModulo(0,3,"??ry????")).toBe("y");
    })

    it("1,3,??ry????=>?", () => {
        expect(getModulo(1,3,"??ry????")).toBe("?");
    })
    
    it("2,3,??ry????=>r", () => {
        expect(getModulo(2,3,"??ry????")).toBe("r");
    })
})

describe("doList", () => {
    it("reads list of entries", () => {
        let data = 
`rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???
`;
        expect(doList(data)).toBe(16);
    })
})
