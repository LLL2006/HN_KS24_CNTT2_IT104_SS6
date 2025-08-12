class Member {
    constructor(
        public id: number,
        public name: string,
        public isBlocked: boolean = false
    ) {}
}

class Library {
    private members: Member[] = [];
    private nextId: number = 1;

    registerMember(name: string): void {
        const newMember = new Member(this.nextId++, name);
        this.members.push(newMember);
        console.log(`Đã đăng ký thành viên: ${name} (ID: ${newMember.id})`);
    }

    blockMember(id: number, blocked: boolean = true): void {
        const member = this.members.find(m => m.id === id);
        if (member) {
            member.isBlocked = blocked;
            console.log(`Thành viên ${member.name} đã được ${blocked ? "khóa" : "mở khóa"}.`);
        } else {
            console.log(`Không tìm thấy thành viên có ID ${id}.`);
        }
    }

    showMembers(): void {
        console.log("\nDanh sách thành viên:");
        if (this.members.length === 0) {
            console.log("Chưa có thành viên nào.");
            return;
        }
        this.members.forEach(m => {
            console.log(`ID: ${m.id}, Tên: ${m.name}, Trạng thái: ${m.isBlocked ? "Bị khóa" : "Hoạt động"}`);
        });
    }
}

const myLibrary = new Library();

myLibrary.registerMember("Nguyễn Văn A");
myLibrary.registerMember("Trần Thị B");

myLibrary.showMembers();

myLibrary.blockMember(1, true);

myLibrary.blockMember(1, false);

myLibrary.showMembers();