import { readMapString } from "../ex3_1"
import { isRotatedSquare, getRotatedSquareCount } from '../ex3_2'

describe("isRotatedSquare", () => {
    it("takes map, row, column, length, and tilt", () => {
        expect(isRotatedSquare(
            readMapString(`
                #..#
                ....
                ....
                #..#`),
            0, 0, 3, 0)).toBe(true);
    });
    it("handles rotation 1", () => {

        let map = readMapString(
            `
.#...
....#
.....
#....
...#.`
        );
        expect(isRotatedSquare(map, 0, 0, 4, 1)).toBe(true);
    });

    it("handles rotation 2", () => {

        let map = readMapString(
            `
..#..
.....
#...#
.....
..#..`
        );
        expect(isRotatedSquare(map, 0, 0, 4, 2)).toBe(true);
    });

    it("handles rotation 4", () => {

        let map = readMapString(
            `
....#..
.......
#......
.......
......#
.......
..#....`
        );
        expect(isRotatedSquare(map, 0, 0, 6, 4)).toBe(true);
    });
});

describe("getRotatedSquareCount", () => {
    it("counts nested squares", () => {
        expect(
            getRotatedSquareCount(
                readMapString(`
                    #..#..#
                    .......
                    .......
                    #..#..#
                    .......
                    .......
                    #..#..#
                    `))).toBe(6)


        expect(
            getRotatedSquareCount(
                readMapString(`
                                ..#....
                                ....#..
                                .#....#
                                ...#...
                                #....#.
                                ..#....
                                ....#..
                                `))).toBe(6);
    })

    it("gets documented results", () => {
        expect(
            getRotatedSquareCount(
                readMapString(
                    `
                    #.###
                    .##.#
                    ##.##
                    .#.#.
                    .##.#
                    `))).toBe(5);

                    expect(
                        getRotatedSquareCount(
                            readMapString(
                                `
                                #######
                                #######
                                #######
                                #######
                                #######
                                #######
                                #######
                                `))).toBe(196);


    })
}); 




