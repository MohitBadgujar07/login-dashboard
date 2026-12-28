const loginButton = document.querySelector(".login-button");



    loginButton.addEventListener("click", function(event) {
    event.preventDefault();

    const email = document.querySelector(".email").value;
const password = document.querySelector(".password").value;
   if(email !== '' && password !== ''){
    window.location.href = "dashboard.html";
   }else{
    const messageDiv = document.querySelector(".message");
    messageDiv.textContent = "Please enter both email and password.";
   }
});
