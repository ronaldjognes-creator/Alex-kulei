// 1. DYNAMIC GREETING & DATE
document.addEventListener("DOMContentLoaded", () => {
    const greetingText = document.getElementById("greeting-text");
    const dateText = document.getElementById("current-date");

    if(greetingText && dateText) {
        const now = new Date();
        const hour = now.getHours();
        const dateString = now.toDateString(); // e.g. "Sun Jan 04 2026"

        let msg = "Welcome Reader!";
        if (hour < 12) msg = "Good Morning, Bookworm!";
        else if (hour < 18) msg = "Good Afternoon, Reader!";
        else msg = "Good Evening, Scholar!";

        greetingText.textContent = msg;
        dateText.textContent = dateString;
    }
});

// 2. SHOPPING CART (Simulated)
let count = 0;
// Try to load saved count
if(localStorage.getItem('bookCart')) {
    count = parseInt(localStorage.getItem('bookCart'));
}
// Update display on load
document.getElementById("cart-count").textContent = "Cart: " + count;

function addToCart() {
    count++;
    localStorage.setItem('bookCart', count);
    document.getElementById("cart-count").textContent = "Cart: " + count;
    alert("Book added to your basket!");
}

// 3. THEME TOGGLE (Dark Mode)
const btn = document.getElementById("theme-toggle");

// Check saved theme
if(localStorage.getItem("bookTheme") === "dark") {
    document.body.classList.add("dark-mode");
    btn.textContent = "☀️ Mode";
}

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    
    if(document.body.classList.contains("dark-mode")) {
        localStorage.setItem("bookTheme", "dark");
        btn.textContent = "☀️ Mode";
    } else {
        localStorage.setItem("bookTheme", "light");
        btn.textContent = "🌙 Mode";
    }
});

// 4. FORM VALIDATION
function validateForm(e) {
    e.preventDefault(); // Stop page reload
    
    const name = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const feedback = document.getElementById("feedback");

    // Check if email has '@'
    if(!email.includes("@")) {
        feedback.style.color = "red";
        feedback.textContent = "Error: Email must contain an '@' symbol.";
        return false;
    }

    // Check empty fields
    if(name === "" || email === "") {
        feedback.style.color = "red";
        feedback.textContent = "Error: All fields are required.";
        return false;
    }

    // Success
    feedback.style.color = "green";
    feedback.textContent = "Request Sent! We will email you shortly.";
    document.getElementById("bookForm").reset();
    return true;
}
