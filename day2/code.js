import fs from 'fs'
fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Couldn\'t read the input file')
    } else {
        const summation = (k, n) => {
            const numberOfDigits = (Math.log(k) * Math.LOG10E + 1 | 0)
            let sum = 0;
            while (k <= n) {
                sum+= k+k*(Math.pow(10, numberOfDigits))
                k++
            }
            return sum
        }
        const getEdgeRepeats = (halfLength, lowerLimit, upperLimit) => {
            const firstHalf1 = parseInt(lowerLimit.slice(0, halfLength));
            const secondHalf1 = parseInt(lowerLimit.slice(halfLength));
            const lowestToRepeat = firstHalf1 >= secondHalf1 ? firstHalf1 : firstHalf1 + 1;
            const firstHalf2 = parseInt(upperLimit.slice(0, halfLength));
            const secondHalf2 = parseInt(upperLimit.slice(halfLength));
            const highestToRepeat = firstHalf2 <= secondHalf2 ? firstHalf2 : firstHalf2 - 1;

            if (lowestToRepeat <= highestToRepeat) return {lowerLimit: lowestToRepeat, upperLimit: highestToRepeat}
        }   
   
        const ranges = data
            .split(/,\n|,/)
            .map(r => r.split('-'))
            .flatMap (x => {
                if (x[0].length < x[1].length) {
                    const edge = parseInt(x[1]/Math.pow(10, x[1].length - 1))*Math.pow(10, x[1].length - 1)
                    const splitRanges = [[x[0], String(edge - 1)], [String(edge), x[1]]]  
                    return splitRanges             
                }
                return [x]
            })
        let sum = 0;
        for (let r of ranges) {
            const length = r[0].length;
            if (length%2 !== 0) {
                console.log(`${r} has an odd number of digits`)
                continue    
            }
            const start = r[0]; 
            const end = r[1]; 
            const edges = getEdgeRepeats(length/2, start, end)
            if (!edges) {
                console.log(`${r}'s edges are ${edges}`)
                continue
            }
            sum += summation(edges.lowerLimit, edges.upperLimit)
        }
        console.log(sum)
    }
})