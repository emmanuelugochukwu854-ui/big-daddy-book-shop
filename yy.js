console.log("Welcome to My Library App");
alert("Hello! Welcome to your personal Library Manager.");

function BIGDADDYSBOOKAPP() {
  let library = ["The lion and jewel ", "who will be king", "The greed wife"];

  const option = Number(
    prompt(
      "Please choose an operation:\n 1. View Books\n 2. Add new Book\n 3. Delete old Book\n 4. Exit"
    )
  );

  switch (option) {
    case 1:
      console.log("Your current library:");
      if (library.length === 0) {
        console.log("No books in your library yet!");
      } else {
        for (let i = 0; i < library.length; i++) {
          console.log(`${i + 1}. ${library[i]}`);
        }
      }
      break;

    case 2:
      const newBook = prompt("Enter the name of the book to add:");
      if (newBook) {
        library.push(newBook);
        console.log(`"${newBook}" has been added successfully.`);
      } else {
        console.log("No book name entered!");
      }
      console.log("Updated library:", library);
      break;

    case 3:
      const bookToDelete = prompt("Enter the name of the book to delete:");
      const indexBook = library.indexOf(bookToDelete);

      if (indexBook !== -1) {
        library.splice(indexBook, 1);
        console.log(`"${bookToDelete}" has been deleted successfully.`);
      } else {
        console.log("Book not found in your app!");
      }
      console.log("Updated library:", library);
      break;

    case 4:
      console.log("Thank you for using the big daddy's book App. Goodbye!");
      break;

    default:
      alert("Invalid option! Please choose 1, 2, 3, or 4.");
  }
}

BIGDADDYSBOOKAPP();
