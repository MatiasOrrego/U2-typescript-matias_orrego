interface Person {
    firstName: string;
    lastName: string;
}

let persona: Person = {

firstName: "Mati",
lastName: "Orrego"

}

// PUNTO 4
/* interface Person {
    firstName: string;
    lastName?: string;
}

let persona: Person = {
firstName: "Mati",
}
*/
console.log(`Hola, ${persona.firstName} ${persona.lastName}`);