class DataStorage<T> {
  private items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
    console.log(`Item added to storage.`);
  }

  removeItem(item: T): void {
    const index = this.items.indexOf(item);
    if (index !== -1) {
      this.items.splice(index, 1);
      console.log(`Item removed from storage.`);
    } else {
      console.log(`Item not found in storage.`);
    }
  }

  getAllItems(): T[] {
    return this.items;
  }
}

class User {
  public id: number;
  public name: string;
  public email: string;
  private password: string;
  public phone: string;
  private _age: number;
  private notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this._age = 0;
    this.age = age;
  }

  get age(): number {
    return this._age;
  }

  set age(value: number) {
    if (value < 18 || value > 60) {
      throw new Error(`Age must be between 18 and 60. Got: ${value}`);
    }
    this._age = value;
  }

  addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }

  getNotebooks(): NoteBook[] {
    return this.notebooks;
  }

  displayInfo(): void {
    console.log(`────────────────────────`);
    console.log(`User Info:`);
    console.log(`  ID    : ${this.id}`);
    console.log(`  Name  : ${this.name}`);
    console.log(`  Email : ${this.email}`);
    console.log(`  Phone : ${this.phone}`);
    console.log(`  Age   : ${this._age}`);
    console.log(`────────────────────────`);
  }
}

class Note {
  public id: number;
  public title: string;
  public content: string;
  public userId: User;

  constructor(id: number, title: string, content: string, author: User) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.userId = author;
  }

  preview(): string {
    const short =
      this.content.length > 50
        ? this.content.substring(0, 50) + "..."
        : this.content;
    return `[Note #${this.id}] "${this.title}" by ${this.userId.name}: ${short}`;
  }
}

class NoteBook {
  public id: number;
  public title: string;
  private notes: Note[] = [];

  constructor(id: number, title: string) {
    this.id = id;
    this.title = title;
  }

  addNote(note: Note): void {
    this.notes.push(note);
    console.log(`Note "${note.title}" added to notebook "${this.title}".`);
  }

  removeNote(noteId: number): void {
    const index = this.notes.findIndex((n) => n.id === noteId);
    if (index !== -1) {
      console.log(`Note "${this.notes[index].title}" removed from notebook "${this.title}".`);
      this.notes.splice(index, 1);
    } else {
      console.log(`Note with ID ${noteId} not found.`);
    }
  }

  getNotes(): Note[] {
    return this.notes;
  }

  displayNotes(): void {
    console.log(`\nNoteBook: "${this.title}"`);
    if (this.notes.length === 0) {
      console.log(`  (no notes)`);
      return;
    }
    this.notes.forEach((note) => console.log(`  → ${note.preview()}`));
  }
}

class Admin extends User {
  private role: string = "admin";

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(id, name, email, password, phone, age);
  }

  manageNotes(notebook: NoteBook): void {
    console.log(`\nAdmin "${this.name}" is managing notebook: "${notebook.id}"`);
    const notes = notebook.getNotes();
    if (notes.length === 0) {
      console.log(`  No notes to manage.`);
      return;
    }
    notes.forEach((note) => {
      console.log(`  Managing note: ${note.preview()}`);
    });
  }

  displayInfo(): void {
    super.displayInfo();
    console.log(`  Role  : ${this.role}`);
    console.log(`────────────────────────`);
  }
}

const user1 = new User(1, "Ahmed Ali", "ahmed@example.com", "pass123", "01012345678", 25);
const user2 = new User(2, "Sara Mohamed", "sara@example.com", "pass456", "01098765432", 30);
const admin = new Admin(3, "Admin Eslam", "admin@example.com", "adminpass", "01111111111", 35);

user1.displayInfo();
user2.displayInfo();
admin.displayInfo();

const note1 = new Note(1, "My First Note", "This is the content of my very first note in the system.", user1);
const note2 = new Note(2, "Shopping List", "Milk, Bread, Eggs, Butter, Coffee, Sugar.", user1);
const note3 = new Note(3, "Meeting Notes", "Discussed project roadmap and assigned tasks to team members.", user2);
const note4 = new Note(4, "Ideas", "Build a new app using TypeScript and MongoDB.", user2);

console.log(note1.preview());
console.log(note2.preview());
console.log(note3.preview());
console.log(note4.preview());

const notebook1 = new NoteBook(1, "Ahmed's Personal Notebook");
const notebook2 = new NoteBook(2, "Sara's Work Notebook");

notebook1.addNote(note1);
notebook1.addNote(note2);
notebook2.addNote(note3);
notebook2.addNote(note4);

user1.addNotebook(notebook1);
user2.addNotebook(notebook2);

notebook1.displayNotes();
notebook2.displayNotes();

admin.manageNotes(notebook1);
admin.manageNotes(notebook2);

notebook1.removeNote(2);
notebook1.displayNotes();

const noteStorage = new DataStorage<Note>();
noteStorage.addItem(note1);
noteStorage.addItem(note2);
noteStorage.addItem(note3);
noteStorage.removeItem(note2);

const userStorage = new DataStorage<User>();
userStorage.addItem(user1);
userStorage.addItem(user2);
userStorage.addItem(admin);

try {
  const invalidUser = new User(99, "Young", "y@y.com", "pass", "000", 15);
} catch (e: any) {
  console.log(`Age validation error caught: ${e.message}`);
}

try {
  const oldUser = new User(100, "Old", "o@o.com", "pass", "000", 70);
} catch (e: any) {
  console.log(`Age validation error caught: ${e.message}`);
}
