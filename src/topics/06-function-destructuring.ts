export interface Product {
    description: string;
    price: number;
}

// const phone: Product = {
//     description: 'Oppo Reno 13 Pro 5G',
//     price: 150,
// }

// const tablet: Product = {
//     description: 'Samsung Tab S10 Pro',
//     price: 200,
// }

interface taxCalculationOptions {
    tax: number;
    products: Product[];
}

// function taxCalculation( options: taxCalculationOptions ): [number, number] {

// function taxCalculation( {tax, products} : taxCalculationOptions ): [number, number] {

export function taxCalculation( options : taxCalculationOptions ): [number, number] {
    const {tax, products} = options;

    let total = 0;

    // options.products.forEach( ({ price }) => { 
    products.forEach( ({ price }) => { 
        total += price;
    })

    return [total, total * tax];
}

// const shoppingCart = [phone, tablet];
// export const tax = 0.15;

// const [result, taxTotal] = taxCalculation({
//     products: shoppingCart, 
//     tax: tax, //tambien se puede poner solo tax porque cuando una propiedad apunta a una variable con el mismo nombre javascript ya reconoce que tax = tax
// });

// console.log('Total: ', result );
// console.log('Tax: ', taxTotal );

