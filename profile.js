async function loadProfile(){
    const {data:{user},error}=await supabaseClient.auth.getUser();
    console.log("User metadata:", user.user_metadata);
    if (error|| !user){
        window.location.replace("login.html");
        return;
    }
    const username=user.user_metadata.username||"student"
    const email=user.email
    const phone =user.user_metadata.phone || "Not provided";
    document.querySelector("#profile-username").textContent=username
    document.querySelector("#profile-email").textContent=`Email: ${email}`
    document.querySelector("#profile-phone").textContent=`Phone: ${phone}`
}

loadProfile()