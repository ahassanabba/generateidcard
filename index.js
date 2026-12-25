const studentForm = document.getElementById("studentForm");
const errorMessage = document.getElementById("errorMessage");
const cardSection = document.getElementById("cardSection");
const printButton = document.getElementById("printButton");

studentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Get the user's input
    const studentName = document.getElementById("studentName").value.trim();
    const schoolName = document.getElementById("schoolName").value.trim();
    const course = document.getElementById("course").value.trim();

    // Hide previous card before validating new input
    cardSection.hidden = true;

    // Check for empty fields
    if (!studentName || !schoolName || !course) {
        showError("Please fill in all required fields before generating your ID card.");
        return;
    }

    // Check that name contains letters
    const namePattern = /^[\p{L}\s.'-]+$/u;

    if (!namePattern.test(studentName)) {
        showError("Please enter a valid student name.");
        return;
    }

    // Clear error message after successful validation
    errorMessage.textContent = "";
    errorMessage.classList.remove("show");

    // Generate a student ID number
    const studentID = "STU-" + Date.now().toString().slice(-8);

    // Display correct information on the ID card
    document.getElementById("cardName").textContent = studentName;
    document.getElementById("cardSchool").textContent = schoolName;
    document.getElementById("cardCourse").textContent = course;
    document.getElementById("cardID").textContent = studentID;

    // Show the completed ID card
    cardSection.hidden = false;
});

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add("show");
}

printButton.addEventListener("click", function () {
    if (!cardSection.hidden) {
        window.print();
    }
});


