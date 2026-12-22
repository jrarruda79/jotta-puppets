
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("form-moldes");

    if (!form) return;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();

        const whatsapp = document.getElementById("whatsapp").value.trim();

        const consentimento = form.querySelector(
            'input[name="consentimento"]'
        );

        if (!nome || !whatsapp || !consentimento.checked) {
            alert("Preencha os dados e aceite o consentimento.");
            return;
        }

        const numeroJotta = "5532998708012";

        const mensagem =
            `Olá! Meu nome é ${nome}.\n\n` +
            "Quero receber gratuitamente os moldes para criar " +
            "meu próprio fantoche de espuma da Jotta Puppets.\n\n" +
            "Vim pelo site e gostaria de receber o material!";

        const link = `https://wa.me/${numeroJotta}?text=${encodeURIComponent(mensagem)}`;

        window.location.href = link;

    });

});
