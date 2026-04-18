// 1. Button Click Event
function showMessage() {
    alert("Welcome to my portfolio!");
}

// 2. Show/Hide Content (DOM Manipulation)
function toggleProject() {
    let info = document.getElementById("moreInfo");
    if (info.style.display === "none") {
        info.style.display = "block";
    } else {
        info.style.display = "none";
    }
}

// 3. Form Validation
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill out all fields!");
        return false;
    }
    return true;
}

// 4. Download CV Button
function downloadCV() {
    alert("Downloading CV...");
}