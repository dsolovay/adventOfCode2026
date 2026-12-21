export function mapData(data) {
    let map = new Map()
    for (let line of data.split("\n")) {
        let x = line.split("-");
        let left = x[0];
        let right = x[1].split(",");
        let rightSet = new Set();
        right.forEach(x => rightSet.add(x));
        map.set(left, rightSet);
    }
    let left; let right;
    for (left of map.keys()) {
        for (right of map.get(left).keys()) {
            if (map.has(right)) {
                map.get(right).add(left);
            } else {
                let s = new Set();
                s.add(left);
                map.set(right, s);
            }
        }
    }
    return map;
}

export function isCorner(map, point) {
    return map.get(point).size === 2;
}

export function isEdge(map, point) {
    return map.get(point).size === 3;
}

export function getCenter(data) {
    let map = mapData(data);
    let side = Math.sqrt(map.size);
    let square = new Array(side);
    for (let i = 0; i < side; i++) {
        square[i] = new Array(side);
    }

    let used = new Set();

    for (let row = 0; row < side; row++) {
        for (let col = 0; col < side; col++) {
            
            let isGood = 
                row === 0 || row === side -1 ? 
                (col === 0 || col === side - 1? isCorner : isEdge):
                (col === 0 || col === side - 1? isEdge : (map, point) => !isEdge(map,point) && !isCorner(map,point));
                
            let newPoint = map.keys().find(x => isGood(map,  x) &&
                 (col === 0 || map.get(x).has(square[row][col-1])) && 
                 (row === 0 || map.get(x).has(square[row-1][col])) &&
                 !used.has(x));
            square[row][col] = newPoint;
            used.add(newPoint);
        }
    }
    console.log(square);
    let mid = Math.floor(side/2);
    return square[mid][mid];
}