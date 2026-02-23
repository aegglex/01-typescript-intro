interface Character {
    name: string,
    age: number,
    hp: number,
    showHp: () => void;
}

const healCharacter = ( character: Character, amount: number) => {
    character.hp += amount;
}

const attackCharacter = ( character: Character, amount: number) => {
    character.hp -= amount;
}

const orpheus : Character = {
    name: 'Orpheus',
    age: 1000,
    hp: 80,
    showHp() {
        console.log(`Hp: ${this.hp}`);
    },
}

healCharacter(orpheus, 10);

attackCharacter(orpheus, 40);

console.log('Orpheus: ');
orpheus.showHp();

export {};