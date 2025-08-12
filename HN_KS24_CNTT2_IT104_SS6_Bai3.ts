abstract class Animal {
    // Method thường
    eat() {
        console.log("Đang ăn...");
    }

    // Abstract method
    abstract makeSound(): void;
}

class Dog extends Animal {
    makeSound(): void {
        console.log("Gâu gâu!");
    }
}

class Cat extends Animal {
    makeSound(): void {
        console.log("Meo meo!");
    }
}

let dog = new Dog();
dog.eat();         // "Đang ăn..."
dog.makeSound();   // "Gâu gâu!"

let cat = new Cat();
cat.eat();         // "Đang ăn..."
cat.makeSound();   // "Meo meo!"
