class Student {
    private id: number;
    private name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    getId(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }
}

let allStudents: Student[] = [];

class Classroom {
    private students: Student[] = [];
    showStudents(): void {
        console.log("Danh sách học sinh");
        this.students.forEach(s => {
            console.log(`ID: ${s.getId()}, Name: ${s.getName()}`);
        });
    }
    addStudent(student: Student): void {
        this.students.push(student);
    }
    filterStudent(id: number): Student[] {
        return this.students.filter(s => s.getId() === id);
    }
    addStudentInClass(studentId: number): void {
        const index = allStudents.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
           this.students.push(allStudents[index]!);
            allStudents.splice(index, 1); 
        } else {
            console.log(`Không tìm thấy học sinh có ID ${studentId} trong danh sách tất cả học sinh.`);
        }
    }
}

allStudents.push(
    new Student(1, "An"),
    new Student(2, "Bình"),
    new Student(3, "Chi"),
    new Student(4, "Dũng"),
    new Student(5, "Hà"),
    new Student(6, "Khoa")
);

const classA = new Classroom();
const classB = new Classroom();

classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);

classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);

console.log("Lớp A:");
classA.showStudents();

console.log("\nLớp B:");
classB.showStudents();

console.log("\nTìm học sinh ID=2 trong lớp A:");
console.log(classA.filterStudent(2));