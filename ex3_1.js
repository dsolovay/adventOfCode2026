export function isTree(map, x, y) {
    

    if (x < 0 || x > map.length - 1) {
        throw 'bad coordinates';
    }
    if (y < 0 || y > map[x].length - 1) {
        throw 'bad coordinates';
    }

    return map[x][y] == '#';
}

export function readMapString(mapString) {
    const lines = mapString.split("\n");
    const output = [];
    for(let line of lines) {  
        line = line.trim();      
        if (line !== "") {
            output.push(line.split(""));
        } 
    }
    return output;
}

export function isSquare(map, top, left, right) {
    let length = right - left;
    let bottom = top + length;
    if (bottom > map.length - 1) {
        return false;
    }
    try {
        return  map[top][left] === '#' &&
        map[top][right] === '#' &&
        map[bottom][left] === '#' && 
        map[bottom][right] == '#';
    }
    catch {
        throw `isSquare: top=${top} left=${left} right=${right}`
    }
    

}

export function countSquares(map) {
    let count = 0;
    for (let i = 0; i < map.length; i++) {
        for (let j = 0; j < map[i].length; j++) {
            if (isTree(map, i, j)) {
                for (let k = j + 1; k < map[i].length; k++) {
                    if(isTree(map, i, k) && isSquare(map, i, j, k)){
                        count++;
                    }
                }
            }
        }
    }
    return count;
}
