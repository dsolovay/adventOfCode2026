import { expect } from 'vitest';
import { mapData, isCorner, isEdge, getCenter } from './ex6_1.js'

/*
--- Day 6: Obscured Airfield ---
Visibility from the storms is so bad that you don't even notice the towering control tower until you're almost right next to it. Although there haven't been any planes in or out recently, an entire delivery of pixie dust is still here from one of the last planes that made it in. Since it's not a very safe substance to handle, the Elves shoo you away while they transfer it to the train.

Because no planes are flying, the airfield staff are taking this opportunity to install a completely new airfield lighting system. The lighting system is a large, square grid of lights; each light is connected to the orthogonally (not diagonally) adjacent lights by wires.

There's just one problem: the lighting system is currently all tangled up, and the Elves are having trouble untangling it. Fortunately, it comes with an instruction manual (your puzzle input) which describes which lights are connected to which other lights.

For example, suppose you had the following instruction manual:

7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3
Each line of text contains the ID of a light, a dash, and then a comma-separated list of other light IDs that the first light is connected to. So, the line 7-8 means "light 7 is connected to light 8", while the line 5-7,6,2 means "light 5 is connected to light 7, light 6, and light 2" (but says nothing about whether lights 7, 6, or 2 are connected with each other). Connections aren't directional; 1-2 means the same thing as 2-1.

Visually, the above example unfolds into the following shape:

4--9--2
|  |  |
1--6--5
|  |  |
3--8--7
To begin, the Elves would like to know the ID of the light which is exactly in the middle of the grid. In the above example, the ID of the light in the middle of the grid is 6.

Analyze the wire connections described in the instruction manual. What is the ID of the light which is exactly in the middle of the grid?
*/

/* My analysis

Steps to solve:
1. Load data into map of id to connections
2. Identify corners (2 connex)
3. Identify edges (3 connex)
4. Populate corner at [0][0]
5. Populate edge by selecting edge pieces until next corner reached
6. Populate rows by selecting open vertex of [0][0]
7. Identify size
8. Return [size/2 -1][size/2 -1]
 
Required methods
1. Map data
2. Identify coreners and edges
3. Continue edge
4. Start edge
5. Get size
6. Orchestration

*/

describe("mapData", () => {
    let data = "1-2,3";
    it("1-2,3->map", () => {
        let map = mapData(data);
        expect(map.get("1").size).toBe(2)
        expect(map.get("1")).toContain("2");
        expect(map.get("1")).toContain("3");
        expect(map.get("2")).toContain("1");
        expect(map.get("3")).toContain("1");

    });

    it("1-2,3/7-8/4-7->map", () => {
        let map = mapData("1-2,3\n7-8\n4-7");
        expect(map.get("1")).toContain("2");
        expect(map.get("1")).toContain("3");
        expect(map.get("7")).toContain("8");
        expect(map.get("7")).toContain("4");

    })

});

describe("isCorner", () => {
    let data =
        `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`
    let map = mapData(data);
    it("4,2,3,7 are true, 9,1,6,5,8 are false", () => {
        expect(isCorner(map, "4")).toBe(true);
        expect(isCorner(map, "2")).toBe(true);
        expect(isCorner(map, "3")).toBe(true);
        expect(isCorner(map, "7")).toBe(true);

        expect(isCorner(map, "9")).toBe(false);
        expect(isCorner(map, "1")).toBe(false);
        expect(isCorner(map, "6")).toBe(false);
        expect(isCorner(map, "5")).toBe(false);
        expect(isCorner(map, "8")).toBe(false);
    });
});

describe("isEdge", () => {
    let data =
        `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`
    let map = mapData(data);
    it("9,1,5,8 are true, 4,2,6,3,7 are false", () => { 
        expect(isEdge(map, "9")).toBe(true);
        expect(isEdge(map, "1")).toBe(true);
        expect(isEdge(map, "5")).toBe(true);
        expect(isEdge(map, "8")).toBe(true);

        expect(isEdge(map, "4")).toBe(false);
        expect(isEdge(map, "2")).toBe(false);
        expect(isEdge(map, "6")).toBe(false);
        expect(isEdge(map, "3")).toBe(false);
        expect(isEdge(map, "7")).toBe(false);
    });
})

describe("findCenter", () => {
    it("finds 6 for documented example", () => {
         let data =
        `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;
        expect(getCenter(data)).toBe("6");
    
    } );
});

