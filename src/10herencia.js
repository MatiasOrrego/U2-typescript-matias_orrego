"use strict";
class Car {
    constructor(make) {
        this.make = make;
    }
    drive() {
        console.log(`Driving a ${this.make}`);
    }
}
class ElectricCar extends Car {
    constructor(make, batteryLife) {
        super(make);
        this.batteryLife = batteryLife;
    }
    charge() {
        console.log(`El coche ${this.make} se está cargando. Vida de batería: ${this.batteryLife} horas.`);
    }
}
const tesla = new ElectricCar("Tesla", 100);
tesla.drive();
tesla.charge();
