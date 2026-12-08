async function updateAuthUI() {

    const { data: { session }, error } =
        await supabaseClient.auth.getSession();

    const loginBtn = document.querySelector("#loginBtn");
    const signupBtn = document.querySelector("#signupBtn");
    const logoutBtn = document.querySelector("#logoutButton");
    const profileBtn = document.querySelector("#profileBtn");

    if (error || !session) {

        loginBtn.style.display = "inline-block";
        signupBtn.style.display = "inline-block";
        logoutBtn.style.display = "none";
        profileBtn.style.display = "none";

    } else {

        loginBtn.style.display = "none";
        signupBtn.style.display = "none";
        logoutBtn.style.display = "inline-block";
        profileBtn.style.display = "inline-block";

    }
}

updateAuthUI();