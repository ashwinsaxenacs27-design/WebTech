const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault(); 
        
        let userName = document.getElementById("name").value;
        
        alert("Thanks for registering, " + userName + "! See you at IILM Greater Noida.");
        
        registerForm.reset(); 
    });
}