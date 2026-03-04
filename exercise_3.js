// Initialize counter variable
let counter = 0;

// Variable to store user option
let option;

// Menu loop
do {
    // Display menu and current counter value
    option = parseInt(
        prompt(
            "Current counter value: " + counter + "\n\n" +
            "1. Increment counter\n" +
            "2. Decrement counter\n" +
            "3. Exit\n\n" +
            "Choose an option:"
        )
    );

    // Handle menu options
    switch (option) {

        case 1:  // Increment counter
            counter++;
            alert("Counter incremented.\nNew value: " + counter);
            break;

        case 2:  // Decrement counter
            counter--;
            alert("Counter decremented.\nNew value: " + counter);
            break;

        case 3:  
            alert("Program finished.");
            break;

        default:
            alert("Invalid option. Please try again.");
    }

} while (option !== 4);