import { bottom } from '../ex1_2'
import { product, counter, reader } from '../ex1_1'

describe('bottom', () => {
    it('should pick bottom X values', () => {
        const map = new Map()
        map.set(10, 5);
        map.set(3, 4);
        map.set(12, 7);
        map.set(90, 1);
        const result = bottom(3, map)
        expect(result).toStrictEqual([90, 3, 10]);
    })
});

describe('integration', () => {
    it("should return correct value from file system", async () => {
        expect(product(bottom(3, counter(await reader("./data/ex1_1_sample.txt"))))).toBe(193050);
    });

});