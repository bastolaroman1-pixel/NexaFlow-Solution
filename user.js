async function displayUser() {

    const welcomeUser = document.querySelector("#welcomeUser");

    const { data: { user }, error } =
        await supabaseClient.auth.getUser();

    if (error || !user) {
        welcomeUser.style.display = "none";
        return;
    }

    const username = user.user_metadata.username;

    welcomeUser.textContent = `Welcome, ${username}!`;
    welcomeUser.style.display = "block";
}

displayUser();