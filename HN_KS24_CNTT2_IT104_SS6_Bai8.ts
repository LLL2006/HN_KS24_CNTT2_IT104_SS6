class Book {
    constructor(
        private id: number,
        private title: string,
        private author: string,
        private stock: number,
        private status: string 
    ) {}

    getId(): number {
        return this.id;
    }

    getTitle(): string {
        return this.title;
    }

    getAuthor(): string {
        return this.author;
    }

    getStock(): number {
        return this.stock;
    }

    getStatus(): string {
        return this.status;
    }

    setStock(newStock: number): void {
        this.stock = newStock;
    }

    setStatus(newStatus: string): void {
        this.status = newStatus;
    }
}

class Member {
    constructor(
        private id: number,
        private name: string,
        private contact: string,
        private lendedBooks: LendedBook[] = [],
        private status: string = "Đang hoạt động"
    ) {}

    getId(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }

    getContact(): string {
        return this.contact;
    }

    getLendedBooks(): LendedBook[] {
        return this.lendedBooks;
    }

    getStatus(): string {
        return this.status;
    }

    setStatus(newStatus: string): void {
        this.status = newStatus;
    }
}

class LendedBook {
    constructor(
        private memberId: number,
        private bookId: number,
        private dueDate: Date
    ) {}

    getMemberId(): number {
        return this.memberId;
    }

    getBookId(): number {
        return this.bookId;
    }

    getDueDate(): Date {
        return this.dueDate;
    }
}

class Library {
    private books: Book[] = [];
    private members: Member[] = [];

    addBook(book: Book): void {
        this.books.push(book);
        console.log(`Đã thêm sách "${book.getTitle()}" vào thư viện.`);
    }

    showBooks(): void {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(b => {
            console.log(`ID: ${b.getId()}, Tiêu đề: ${b.getTitle()}, Tác giả: ${b.getAuthor()}, Số lượng: ${b.getStock()}, Tình trạng: ${b.getStatus()}`);
        });
    }
}

const myLibrary = new Library();

const book1 = new Book(1, "Lập trình TypeScript", "Nguyễn Văn A", 5, "Có sẵn");
const book2 = new Book(2, "Học JavaScript", "Trần Thị B", 3, "Có sẵn");
const book3 = new Book(3, "Cấu trúc dữ liệu & Giải thuật", "Lê Văn C", 2, "Có sẵn");

myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);

myLibrary.showBooks();
