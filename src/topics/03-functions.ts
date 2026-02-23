
function addNumbers(a: number, b:number) {
    return a + b;

}

let multiply = (fistNumber: number, secondNumber?: number, base: number = 2) => fistNumber * (secondNumber ?? base);

const addNumbersArrow = ( a: number, b: number ):string => {
    return `${a + b}`;
}


// const result: number = addNumbers(1, 2)
// const result2: string = addNumbersArrow(1, 2)
// const multiplyResult: number = multiply(5, 4)

// console.log({ result })
// console.log({ result2 })
// console.log({ multiplyResult})

interface Character {
    name: string,
    hp: number,
    showHp: () => void;
}

const healCharacter = (character: Character, amount: number) => {
    character.hp += amount;
}

const orpheus: Character = {
    name: 'Orpheus',
    hp: 60,
    showHp() {
        console.log(`Salud igual a: ${this.hp}`);
    },
}

healCharacter(orpheus, 20);
orpheus.showHp();

export {};