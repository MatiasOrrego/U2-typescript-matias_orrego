class CarConstructor {
    make: string;
    constructor(make: string) {
        this.make = make;
    }
    drive() {
        console.log(`Driving a ${this.make}`);
    }
}

const Car = new CarConstructor("Toyota");
Car.drive();
;
