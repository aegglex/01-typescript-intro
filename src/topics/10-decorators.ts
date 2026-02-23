function classDecortator<T extends {new (...args:any[]) : {} }>(
    constructor: T,
) {
    return class extends constructor {
        newProperty = 'New Property';
        hello = 'override';
    }
}

@classDecortator
export class superClass {
    public myProperty: string = 'Abc123';

    print() {
        console.log('Hola mundo');
        
    }

}

console.log( superClass );

const myClass = new superClass();
console.log( myClass );

