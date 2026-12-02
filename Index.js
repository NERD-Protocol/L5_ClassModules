import Magazine from "./Magazine.js";
import Book from "./Book.js";

let magazine = new Magazine(123, "Журналоид", false, true);
let book = new Book(324, "Журнолаид", false);

magazine.Show();
book.Show();

let clonedBook = Book.Clone(book);

if(clonedBook === book)
    console.log("Клон схож с оригиналом");
else
    console.log("Клон не схож с оригиналом");