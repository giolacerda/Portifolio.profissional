const form = document.getElementById("contact-form");
const formMsg = document.getElementById("form-msg");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || message === ""){
        formMsg.style.color = "#ff4d4d";
        formMsg.textContent = "Por favor, preencha todos os campos!";
        return;
    }

    formMsg.style.color = "#00ff00";
    formMsg.textContent = "Mensagem enviada com sucesso!";

    // Limpa o formulário
    form.reset();
});
