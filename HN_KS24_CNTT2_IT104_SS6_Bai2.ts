abstract class Job {
    type: string;
    constructor(type: string) {
        this.type = type;
    }
    abstract calculateSalary(): void;
}

class PartimeJob extends Job {
    private workingHour: number;
    constructor (type: string, workingHour: number) {
        super(type);
        this.workingHour = workingHour;
    }
    calculateSalary(): void {
        console.log(`Lương partime: ${30000 * this.workingHour}`);
    }
}

class FulltimeJob extends Job {
    constructor(type: string) {
        super(type);
    }
    calculateSalary(): void {
        console.log("Lương fulltime là 10.000.000");
    }
}

let partJob = new PartimeJob("Đứng đường", 30);
let fulltime = new FulltimeJob("Quản lý");
partJob.calculateSalary();
fulltime.calculateSalary();