const signupForm=document.querySelector(".signup-form");

signupForm.addEventListener("submit",async function(event){
    event.preventDefault()

const username = document.querySelector("#username").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    const confirmPassword = document.querySelector("#confirm-password").value;

    const message = document.querySelector("#signup-message");

    
    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        return;
    }

    try {

        
        const { data, error } = await supabaseClient.auth.signUp({

            email: email,
            password: password,

            options: {
                data: {
                    username: username,
                    phone: phone
                }
            }

        });

        if (error) {
            message.textContent = error.message;
            return;
        }

        message.textContent =
            "Registration successful! Please check your email for verification.";

        console.log("Registered user:", data.user);

    } catch (error) {

        message.textContent = "Something went wrong. Please try again.";
        console.error(error);

    }

});