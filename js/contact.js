// Formulário de contato: o site é estático (GitHub Pages), então não há
// servidor para receber a mensagem. Em vez de enviar, mostramos um aviso.
const form = document.querySelector('[data-contact-form]');
const status = document.querySelector('[data-form-status]');

// ao limpar o formulário, apaga também o aviso
form.addEventListener('reset', function() {
    status.textContent = '';
});

form.addEventListener('submit', function(e) {
    e.preventDefault(); // impede o envio (o navegador já validou os campos obrigatórios)
    const nome = form.nome.value.trim();
    form.reset(); // limpa os campos (e o aviso anterior)
    status.textContent = `Obrigado, ${nome}! Esta é uma página de demonstração: a mensagem não foi enviada.`;
});
