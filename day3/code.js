import fs from 'fs';
fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) console.error('An error occurred while trying to read the input')
    else {
        const banks = data.split('\n')
        const joltages = banks.map(b => {
            let highestFirstValue = 9
            let index1 = -1;
            const possibleValues = b.slice(0, b.length -1)
            while (index1 === -1) {
                index1 = possibleValues.indexOf(highestFirstValue.toString())
                if (index1 === -1) highestFirstValue--
            }
            const rest = b.slice(index1 + 1)
            let highestSecondValue = 9;
            let index2 = -1;
            while (index2 === -1) {
                index2 = rest.indexOf(highestSecondValue.toString());
                if (index2 === -1) highestSecondValue--
            }
            return highestFirstValue*10 + highestSecondValue
        })
        let sum = 0;
        for (let j of joltages) sum+= j
        console.log(`Total output joltage: ${sum}`)
    }
})