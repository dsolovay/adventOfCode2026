export function isRotatedSquare(map, top, left, length, tilt) {
    // Tilt
    let vertices = [
        [top, left + tilt],                   // Top left, tilted right       
        [top + tilt, left + length],          // Top right, ilted down
        [top + length, left + length - tilt], // Bottom right, tilted left
        [top + length - tilt, left]];         // Bottom left, tilted up

    // console.debug("map", map)

    for (let i = 0; i < 4; i++) {

        let row = vertices[i][0];
        let col = vertices[i][1];

        // console.debug("point", i, "row", row, "col", col);

        if (row < 0 || row > map.length - 1) {
            return false;
        }

        if (col < 0 || col > map[row].length - 1) {
            return false;
        }

        if (map[row][col] != '#') {
            return false;
        }
    }

    return true;
}

export function getRotatedSquareCount(map) {
    // get dimensions
    let height = map.length;
    let width = 0;
    for (let i = 0; i < map.length; i++) {
        if (width < map[i].length) {
            width = map[i].length;
        }
    }
    let maxLength = Math.min(height, width) - 1;

    let count = 0;

    // for each row (except last--square cant start on last row)
    for (let i = 0; i < map.length - 1; i++) {
        // for each column, except last (as above)
        for (let j = 0; j < map[i].length - 1; j++) {
            // check lengths 1 through min(remaing vertical and horizontal rows)
            for (let len = 1;
                len < Math.min(map.length - i, map[i].length - j);
                len++) {    // check rotation 0 up to length -1
                for (let rotation = 0; rotation < len; rotation++)
                    if (isRotatedSquare(map, i, j, len, rotation)) {
                        count++;
                    }

            }
        }
    }
    return count;
}
