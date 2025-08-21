"use strict";
class CarConstructor {
    constructor(make) {
        this.make = make;
    }
    drive() {
        console.log(`Driving a ${this.make}`);
    }
}
const Car = new CarConstructor("Toyota");
Car.drive();
;
