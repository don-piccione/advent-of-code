import fs from 'fs'

fs.readFile("input.txt", {encoding: 'utf8'}, (err, data) => {
    if (err) {
        console.error('Coulnd\'t read the file')
    } else {
        const input = data.split("\n")
        let dialValue = 50;
        let zeros = 0;
        for (let step of input) {
            const rotation = {
                direction: step[0] === "L" ? "left" : "right",
                value: parseInt(step.slice(1)) 
            }
            rotation.direction === "left" ? dialValue -= rotation.value : dialValue += rotation.value
            if (dialValue%100 === 0) zeros++
        }
        console.log(zeros)
    }
});



