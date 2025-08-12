// Xây dựng interface IAnimal
interface IAnimal {
    name: string;
    age: number;
    category: string;
    sound(): string;
    getDetails(): string;
    move(): string;
    feed(): string;
}

// Xây dựng lớp trừu tượng Animal
abstract class Animal implements IAnimal {
    constructor (
        public name: string,
        private _age: number,
        public category: string,
        protected foodType: string
    ) {}

    get age(): number {
        return this._age;
    }
    set age(value: number) {
        if (value > 0) {
            this._age = value;
        }
    }

    abstract sound(): string;
    abstract move(): string;

    getDetails(): string{
        return `name: ${this.name}, age: ${this.age}, category: ${this.category}, foodType: ${this.foodType}`;
    }
    feed(): string {
        return "Feed"
    }
}

// Xây dựng các lớp con
class Mammal extends Animal {
    constructor(
        name: string,
        age: number,
        category: string,
        foodType: string,
        private _furColor: string
    ) {
        super(name, age, category, foodType);
    }

    get furColor(): string {
        return this._furColor;
    }
    set furColor(value: string) {
        this._furColor = value;
    }

    sound(): string {
        return `${this.name} phát ra tiếng gầm hoặc sủa`;
    }

    move(): string {
        return `${this.name} đang chạy`;
    }
}

class Bird extends Animal {
    constructor(
        name: string,
        age: number,
        category: string,
        foodType: string,
        private _wingSpan: number
    ) {
        super(name, age, category, foodType);
    }

    get wingSpan(): number {
        return this._wingSpan;
    }
    set wingSpan(value: number) {
        this._wingSpan = value;
    }

    sound(): string {
        return `${this.name} hót líu lo`;
    }

    move(): string {
        return `${this.name} đang bay`;
    }
}

class Reptile extends Animal {
    constructor(
        name: string,
        age: number,
        category: string,
        foodType: string,
        private _venomous: boolean
    ) {
        super(name, age, category, foodType);
    }

    get venomous(): boolean {
        return this._venomous;
    }
    set venomous(value: boolean) {
        this._venomous = value;
    }

    sound(): string {
        return `${this.name} phát ra tiếng rít`;
    }

    move(): string {
        return `${this.name} đang bò`;
    }
}

class Zookeeper {
    careForAnimal(animal: Animal): void{
        console.log(`Care for ${animal.name}`);
    }
    report(): void {
        console.log(`Report for ${Animal.name}`);
    }
}

const animals: Animal[] = [
    new Mammal("Sư tử", 5, "Thú có vú", "thịt", "vàng"),
    new Bird("Đại bàng", 3, "Chim", "thịt", 2.1),
    new Reptile("Rắn hổ mang", 2, "Bò sát", "chuột", true)
];
animals.forEach(animal => {
    console.log(animal.getDetails());
    console.log(animal.sound());
    console.log(animal.move());
    console.log(animal.feed());
    console.log("---");
});

const keeper = new Zookeeper();
animals.forEach(animal => {
    keeper.careForAnimal(animal);
});
