const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const response = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value,
        time: new Date().toLocaleString()
    };

    const responses = JSON.parse(localStorage.getItem("responses")) || [];
    responses.push(response);
    localStorage.setItem("responses", JSON.stringify(responses));

    document.getElementById("successMessage").innerText =
        "Message sent successfully!";
    contactForm.reset();
});

function login() {
    const username = document.getElementById("adminUser").value;
    const password = document.getElementById("adminPassword").value;

    if (username === "admin" && password === "1234") {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("responseBox").style.display = "block";
        showResponses();
    } else {
        document.getElementById("loginMessage").innerText =
            "Wrong username or password";
    }
}

function showResponses() {
    const responses = JSON.parse(localStorage.getItem("responses")) || [];
    const box = document.getElementById("responses");
    box.innerHTML = "";

    if (responses.length === 0) {
        box.innerHTML = "<p>No responses received.</p>";
        return;
    }

    responses.forEach(function(response) {
        const div = document.createElement("div");
        div.className = "response";
        div.innerHTML = `
            <h3>${escapeHtml(response.name)}</h3>
            <p><b>Email:</b> ${escapeHtml(response.email)}</p>
            <p><b>Message:</b> ${escapeHtml(response.message)}</p>
            <p><b>Time:</b> ${escapeHtml(response.time)}</p>
        `;
        box.appendChild(div);
    });
}

function logout() {
    document.getElementById("loginBox").style.display = "block";
    document.getElementById("responseBox").style.display = "none";
    document.getElementById("adminUser").value = "";
    document.getElementById("adminPassword").value = "";
}

document.getElementById("themeBtn").addEventListener("click", function() {
    document.body.classList.toggle("dark");
    this.innerText = document.body.classList.contains("dark")
        ? "Light Mode"
        : "Dark Mode";
});

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&":"&amp;", "<":"&lt;", ">":"&gt;",
            '"':"&quot;", "'":"&#039;"
        }[char];
    });
}
