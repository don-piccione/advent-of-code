import fs from 'fs'

fs.readFile("input.txt", {encoding: 'utf8'}, (err, data) => {
    if (err) {
        console.error('Coulnd\'t read the file')
    } else {

        const rotate = ({current, value, direction}) => {
            const newValue = direction === "left" ? current - value : current + value
            if (newValue <= 0) {
                return {
                    dialValue: newValue === 0 ? 0 : 100 - Math.abs(newValue),
                    throughZero: current !== 0 ? true : false
                }
            }
            else if (newValue >= 100) {
                return {
                    dialValue: newValue === 100 ? 0 : newValue - 100,
                    throughZero: current !== 0 ? true : false
                }
            }
            return {
                dialValue: newValue,
                throughZero: false
            }
        }
        const input = data.split("\n")
        let dialValue = 50;
        let zeros = 0;
        let passagesThroughZero = 0;
        for (let step of input) {
            const instruction = {
                direction: step[0] === "L" ? "left" : "right",
                value: parseInt(step.slice(1)) 
            }

            passagesThroughZero += Math.trunc(instruction.value/100);

            const rotationResult = rotate({
                current: dialValue, 
                value: instruction.value%100,
                direction: instruction.direction
            })
            dialValue = rotationResult.dialValue;

            if (dialValue === 0) zeros++
            if (rotationResult.throughZero) passagesThroughZero++;
        }
        console.log(`stops on zeros: ${zeros}`)
        console.log(`goes through zero ${passagesThroughZero} times`)
    }
});



