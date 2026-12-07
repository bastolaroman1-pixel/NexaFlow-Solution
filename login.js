
const loginForm = document.querySelector(".login-card form");

loginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;

    try {

        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            alert(error.message);
            return;
        }

        alert("Login successful! Welcome to NexaFlow.");

        console.log("Logged in user:", data.user);

        window.location.href = "index.html";

    } catch (error) {

        console.error(error);
        alert("Something went wrong. Please try again.");

    }

});
