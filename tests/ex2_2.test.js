import { getFurthest, getUnique, removeLetter, doRearrangedTrip } from '../ex2_2.js'
// roygbvroygbvroygbv
// 0    5    10
describe("getFurthest", () => {
    it("returns furthest letter", () => {
        expect(getFurthest(0, "ryb")).toBe("r");
        expect(getFurthest(6, "ryb")).toBe("r");
        expect(getFurthest(12, "yb")).toBe("b");
        expect(getFurthest(14, "y")).toBe("y");
    })
});

describe("getUnique", () => {
    it("deduplicates steps", () => {
        let result = getUnique("rybryb");
        expect(result).toHaveLength(3);
        expect(result).toContain("r");
        expect(result).toContain("y");
        expect(result).toContain("b");
    }
    )});

    describe("removeLetter", () => {
        it("removes single instance of letter", () => {
            expect(removeLetter("abc", "b")).toBe("ac");
            expect(removeLetter("abcabc", "b")).toBe("acabc");
        });
         it('throws execption if letter not found', () => {  
            expect(() => removeLetter("abcabc", "x")).toThrow('not found');
            
        });
    })

    describe("doRearrangedTrip", () => {
        it("gets letters out of order and returns correct distance travelled", ()=>
        {
            expect(doRearrangedTrip("vrvbvg")).toBe(33);
            expect(doRearrangedTrip("groovyyoyo")).toBe(55);
            expect(doRearrangedTrip("roygbvroygbvroygbv")).toBe(103);            
        })
    })

/* So, your job is to rearrange the colors in the robot's program so that each color causes the robot to move as far as possible. For example, suppose the robot had an initial program of rybryb:

The robot starts at a red waypoint.
The first instruction in the rearranged program could be r (distance 6), y (distance 2), or b (distance 4), so the first instruction should be r.
The next instruction could again be r (distance 6), y (distance 2), or b (distance 4), so the next instruction should be r.
Next, there are no more r instructions left to use; the options are y (distance 2) or b (distance 4). So, the next instruction should be b.
Now, the options are b (distance 6) or y (distance 4), so the next instruction should again be b.
Finally, the only instructions left are all y, so the last two instructions will both be y (distance 4, then distance 6).
So, the program rybryb could be rearranged into rrbbyy, giving a total distance of 32.

Here are a few more examples:

The program vrvbvg could be rearranged into rvvvbg, a total distance of 33.
The program groovyyoyo could be rearranged for a total distance of 55.
The program roygbvroygbvroygbv could be rearranged for a total distance of 103.
*/
