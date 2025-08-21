class CarPrivada {
	#make: string;
	constructor(make: string) {
		this.#make = make;
	}
	drive() {
		console.log(`Driving a ${this.#make}`);
	}
	getMake(): string {
		return this.#make;
	}
}

const myCar = new CarPrivada("Renault");
console.log(myCar.getMake());
