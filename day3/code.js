import fs from 'fs';
fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) console.error('An error occurred while trying to read the input')
    else {
        const findHighestSequence = (string, length) => {
            if (length === 0) return ""
            const possibleValues = string.slice(0, string.length - length + 1)
            let highestValue = 9;
            let index = -1;
            while (index === -1) {
                index = possibleValues.indexOf(highestValue.toString())
                if (index === -1) highestValue--
            } 
            const rest = string.slice(index + 1);
            const result = findHighestSequence(rest, length - 1)
            return highestValue.toString().concat(result)
        } 
        const banks = data.split('\n')
        const digits = 12;
        const joltages = banks.map(b => findHighestSequence(b, digits))
        let sum = 0;
        for (let j of joltages) sum+= parseInt(j)
        console.log(`Total output joltage: ${sum}`)
    }
})