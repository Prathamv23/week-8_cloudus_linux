
const bcrypt = require("bcrypt");

async function passwordDemo() {
    const password = "MyPassword123";

    const hashedPassword = await bcrypt.hash(password, 12);

    console.log("Original password:", password);
    console.log("Hashed password:", hashedPassword);

    const correctPassword = await bcrypt.compare(
        "MyPassword123",
        hashedPassword
    );

    const wrongPassword = await bcrypt.compare(
        "WrongPassword123",
        hashedPassword
    );

    console.log("Correct password:", correctPassword);
    console.log("Wrong password:", wrongPassword);
}

passwordDemo();
