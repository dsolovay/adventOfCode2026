import { isTree, readMapString, isSquare, countSquares } from '../ex3_1'
import { describe } from 'vitest'

describe("isTree", () => {
    let map = [["#", "."], [".", "#"]];
    it("returns true if tree", () => {
        expect(isTree(map, 0, 0)).toBe(true);
    });
    it("returns false if not a tree", () => {
        expect(isTree(map, 1, 1)).toBe(true);
    });
    it("throws if off map", () => {
        expect(() => isTree(map, 2, 1)).toThrow('bad coordinates');
        expect(() => isTree(map, 1, 2)).toThrow('bad coordinates');
    });
});

describe("readMapString", () => {
    let mapString = `
    #...#
    .....
    .....
    .....
    #...#
    `;
    let map = readMapString(mapString);
    it("converts to array", () => {

        expect(map.length).toBe(5);
        expect(map[0].length).toBe(5);
    });

    it("sets trees", () => {
        expect(map[0][0]).toBe("#");
        expect(map[0][4]).toBe("#");
        expect(map[4][0]).toBe("#");
        expect(map[4][4]).toBe("#");
    });

    it("sets gaps", () => {
        expect(map[0][1]).toBe(".");
        expect(map[0][3]).toBe(".");
        expect(map[4][1]).toBe(".");
        expect(map[4][3]).toBe(".");
    });

    it("sets rows in first parameter", () => {
        let rectagularMap = readMapString(
            `.....
         .....
         .....`);
        expect(map[2][4]).toBe('.');
    });



});

describe("isSquare", () => {
    let mapString = `
        #...#
        .....
        .....
        .....
        #...#
        `;
    let map = readMapString(mapString);
    it("takes x, y, and second x and determines if square", () => {
        expect(isSquare(map, 0, 0, 4)).toBe(true);
        expect(isSquare(map, 0, 0, 3)).toBe(false);
    });

    it("inteprets x as row", () => {
        let map = readMapString(
            `...#.#
             ......
             ...#.#`);

        expect(isSquare(map, 0, 3, 5)).toBe(true);
    })


})

describe("countSquares", () => {
    it("counts distinct squares", () => {
        let map = readMapString(
            `#.#.......
             ..........
             #.#.......
             ....#..#..
             ..........
             ..........
             ....#..#..
            `);
        expect(countSquares(map)).toBe(2);
    })

    it("handles documented examples", () => {
        expect(countSquares(readMapString(`
#...#
.....
.....
.....
#...#`

        ))).toBe(1);


        expect(countSquares(readMapString(`
.#..#
.....
.....
.#..#
.....`
        ))).toBe(1);

        expect(countSquares(readMapString(`
.....
.....
.##..
.##..
.....`
                    ))).toBe(1);


expect(countSquares(readMapString(`
#.###
.##.#
##.##
.#.#.
.##.#`
 ))).toBe(1);

expect(countSquares(readMapString(`
#..#
.##.
.##.
#..#`))).toBe(2);

expect(countSquares(readMapString(`
#...#
.....
..#.#
.....
#.#.#`))).toBe(2);


expect(countSquares(readMapString(`
#...#..
.......
..#...#
.......
#...#..
.......
..#...#`))).toBe(2);


expect(countSquares(readMapString(`
.##..
.##.#
.....
#.##.
..##.`))).toBe(2);

expect(countSquares(readMapString(`
#.#.#
.....
#.#.#
.....
#.#.#`))).toBe(5);

expect(countSquares(readMapString(`
#####
#####
#####
#####
#####`))).toBe(30);
    })

});


