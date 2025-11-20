class Transport {
  constructor(brand, speed) {
    this.brand = brand;
    this._speed = speed;
  }
  get speed() { return this._speed; }
  set speed(v) { if (v >= 0) this._speed = v; }
  accelerate(v) { this.speed += v; log(`${this.brand} ускорился до ${this.speed}`); }
  brake(v) { this.speed -= v; log(`${this.brand} замедлился до ${this.speed}`); }
  info() { log(`Транспорт: ${this.brand}, скорость: ${this.speed}`); }
}

class Car extends Transport {
  constructor(brand, speed, doors) {
    super(brand, speed);
    this.doors = doors;
  }
  info() { log(`Авто: ${this.brand}, скорость: ${this.speed}, дверей: ${this.doors}`); }
}

class Bike extends Transport {
  constructor(brand, speed, type) {
    super(brand, speed);
    this.type = type;
  }
  info() { log(`Велосипед: ${this.brand}, тип: ${this.type}, скорость: ${this.speed}`); }
}

class ElectricCar extends Car {
  constructor(brand, speed, doors, battery) {
    super(brand, speed, doors);
    this.battery = battery;
  }
  charge(v) {
    this.battery = Math.min(100, this.battery + v);
    log(`${this.brand} зарядился до ${this.battery}%`);
  }
  info() { log(`Электромобиль: ${this.brand}, скорость: ${this.speed}, заряд: ${this.battery}%`); }
}

function log(msg) {
  const box = document.getElementById("log");
  box.textContent += msg + "\n";
}

const bmw = new Car("BMW", 120, 4);
const trek = new Bike("Trek", 25, "MTB");
const tesla = new ElectricCar("Tesla", 100, 4, 80);

log("Объекты созданы!");
