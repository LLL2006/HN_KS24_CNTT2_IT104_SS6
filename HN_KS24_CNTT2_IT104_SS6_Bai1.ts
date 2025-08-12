abstract class Shape {
    name: string;
    constructor (name: string) {
        this.name = name;
    }
    getName(){
        return this.name;
    }
    abstract getSize(): void;
}

class Rectangle extends Shape {
    private width: number;
    private height: number;
    constructor(name: string, width: number, height: number) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize(): void {
        console.log(`Chiều rộng: ${this.width}, Chiều dài: ${this.height}`);
    }
}

let rect = new Rectangle("Hcn", 5, 10);
console.log("Tên: ", rect.getName());
rect.getSize()
