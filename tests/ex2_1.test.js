import { doStep, doSteps, getWaypoint, reader } from "../ex2_1"

describe("doStep", () => {
  it("handles single", () => {
    expect(doStep(0, 'o')).toBe(1);
    expect(doStep(0, 'r')).toBe(6);
  })
})

/*
A robot with program roygbv would travel a total distance of 11.
A robot with program vbgyor would travel a total distance of 30.
A robot with program vvvvvv would travel a total distance of 35.
*/

describe("doSteps", () => {
    it("handles a series of steps", () => {
        expect(doSteps("roygbv")).toBe(11);
        expect(doSteps("vbgyor")).toBe(30);
        expect(doSteps("vvvvvv")).toBe(35);

    })
})

describe("getWaypoint", () => {
    it("gets letter at roygbv sequence", () => {
        expect(getWaypoint(0)).toBe('r');
        expect(getWaypoint(1)).toBe('o');
        expect(getWaypoint(2)).toBe('y');
        expect(getWaypoint(3)).toBe('g');
        expect(getWaypoint(4)).toBe('b');
        expect(getWaypoint(5)).toBe('v');
        expect(getWaypoint(6)).toBe('r');
    })
})

describe("reader", ()=> {
    it("gets data string", async () => {
        const data = await reader("./data/ex2_1_data.txt");
        expect(data).toHaveLength(1069);
        expect(data).toMatch(/^bgoogvbbggggbbb/);
    })
})