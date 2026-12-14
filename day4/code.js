import fs from 'fs';
fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) console.error('Couldn\'t read the input.txt file')
    else {
        const map = data
            .split('\n')
            .map(x => x
                .replaceAll(".", "0")
                .replaceAll('@', "1")
                .split("")
                .map(s => parseInt(s))
            )
            
        const offsets = [
            {
                x:-1, 
                y:-1
            },
            {
                x:-1,
                y:0},
            {
                x:-1,
                y:1
            },
            {
                x:0,
                y:-1
            },
            {
                x:0,
                y:1
            },
            {
                x:1,
                y:-1},
            {
                x:1,
                y:0
            },
            {
                x:1,
                y:1
            }
        ]
        for (let rowIndex = 0; rowIndex < map.length; rowIndex++) {
            const row = map[rowIndex]
            for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
                const value = row[columnIndex]
                if (value === 0) continue
                for (let o of offsets) {
                    const adjacent = map?.[rowIndex + o.x]?.[columnIndex + o.y] ?? 0
                    if(adjacent > 0) map[rowIndex][columnIndex]++
                }
            }
        }
        const accessableRolls = map.flat(1).filter(x => x < 5 && x !== 0).length
        console.log(`The number of rolls accessable is ${accessableRolls}`)
    }
})