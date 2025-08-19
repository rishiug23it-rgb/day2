function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let dept = document.getElementById("dept").value;
    let year = document.getElementById("year").value;
    let title = document.getElementById("title").value.trim();

    // Check all fields filled
    if (!name || !email || !dept || !year || !title) {
        alert("All fields must be filled!");
        return false;
    }

    // Email format check
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Invalid email format!");
        return false;
    }

    alert("Registration Successful");
    return true;
}
