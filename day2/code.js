import fs from 'fs'
fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Couldn\'t read the input file')
    } else {
        const findValuesInRange = (k, n, repetitions) => {
            const numberOfDigits = Math.log(k) * Math.LOG10E + 1 | 0
            const values = [];
            while (k <= n) {
                let sum = 0
                for (let i = 0; i < repetitions; i++) {
                    const exponent = (numberOfDigits)*i 
                    sum+= k*(10**exponent)
                }
                values.push(sum)
                k++
            }
            return values
        }
        const findDividers = (value) => {
            const dividers = [1];
            for (let i = 2; i <= value/2; i++) {
                if (value%i === 0) dividers.push(i)
            }
            return dividers
        }   
        const buildValue = (fragment, fragmentDigits, repetitions) => {
            let value = 0;
            for (let i = 0; i < repetitions; i++) {
                value += fragment*(10**(fragmentDigits*i))
            }
            return value
        }
        const getEdgeFragments = ({low, high, fragmentDigits, totalDigits }) => {
            const repetitions = totalDigits/fragmentDigits
            
            const lowFragment = Math.trunc(low / 10**(totalDigits - fragmentDigits))
            const lowestGuess = buildValue(lowFragment, fragmentDigits, repetitions)
            const lowestPossible = lowestGuess >= low ? lowFragment : lowFragment + 1
            
            const highFragment = Math.trunc(high / 10**(totalDigits - fragmentDigits))
            const highestGuess = buildValue(highFragment, fragmentDigits, repetitions)
            const highestPossible = highestGuess <= high ? highFragment : highFragment - 1
            if (lowestPossible <= highestPossible) return {lowerEdgeFragment: lowestPossible, higherEdgeFragment: highestPossible}
        }  
        const getRanges = (a, b, digitsGap) => {
            const digits = Math.log(b) * Math.LOG10E + 1 | 0;  // Source - https://stackoverflow.com/a/14879700
            if (digitsGap === 0) return [{
                low: a,
                high: b,
                digits: digits
            }]

            const threshold = 10**(digits - 1);
            const range = {
                low: threshold,
                high: b,
                digits: digits
            } 
            const result = getRanges(a, threshold - 1, digitsGap - 1)
            return [...result, range]
        }
        const ranges = data
            .split(/,\n|,/)
            .map(r => r.split('-'))
            .flatMap (x => {
                const a = parseInt(x[0]);
                const b = parseInt(x[1]);
                const digitsGap = x[1].length - x[0].length;
                const ranges = getRanges(a, b, digitsGap)
                return ranges
            })
        const twice = new Set();
        const values = new Set();
        for (let r of ranges) {
            if (r.digits === 1) continue
            const dividers = findDividers(r.digits)
            for (let d of dividers) {
                const edges = getEdgeFragments({low: r.low, high: r.high, totalDigits: r.digits, fragmentDigits: d})
                if (!edges) continue
                else {
                    const parts = r.digits/d;
                    const numbers = findValuesInRange(edges.lowerEdgeFragment, edges.higherEdgeFragment, parts);
                    for (let n of numbers) {
                        values.add(n)
                        if (parts === 2) twice.add(n)
                    }
                }
            }
        }
        let twiceSum = 0;
        for (let n of twice) twiceSum += n
        let sum = 0;
        for (let n of values) sum += n
        console.log(`Sum of IDs made of a sequence repeated twice: ${twiceSum}`) 
        console.log(`Sum of IDS made of a sequence repetad at least twice: ${sum}`) 
    }
})