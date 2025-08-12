interface changeSpeed {
    speedUp(amount: number): void ;
    slowDown(amount: number): void;
    stop(): void;
}

class Vehicle implements changeSpeed {
    private speed: number = 0;
    constructor(initSpeed: number = 0) {
        this.speed = initSpeed;
    }
    
    speedUp(amount: number): void {
        this.speed += amount;
        console.log(`Tăng tốc thêm ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    slowDown(amount: number): void {
        this.speed -= amount;
        console.log(`Giảm tốc ${amount} km/h. Tốc độ hiện tại: ${this.speed} km/h`);
    }
    stop(): void {
        this.speed = 0;
        console.log("Phương tiện đã dừng lại");
    }
}

const car = new Vehicle(10);

car.speedUp(40);
car.slowDown(20);
car.stop();