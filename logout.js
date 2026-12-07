const logoutButton = document.querySelector("#logoutButton");

logoutButton.addEventListener("click", async function () {

    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        console.log(error.message);
        return;
    }

    window.location.href = "login.html";

});