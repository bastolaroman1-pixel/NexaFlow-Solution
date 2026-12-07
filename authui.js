async function updateAuthUI() {

    const { data: { session } } =
        await supabaseClient.auth.getSession();

    const loginBtn = document.querySelector("#loginBtn");
    const signupBtn = document.querySelector("#signupBtn");
    const logoutBtn = document.querySelector("#logoutButton");

    if (session) {
        loginBtn.style.display = "none";
        signupBtn.style.display = "none";
        logoutBtn.style.display = "block";
    } else {
        loginBtn.style.display = "inline-block";
        signupBtn.style.display = "inline-block";
        logoutBtn.style.display = "none";
    }
}

updateAuthUI();