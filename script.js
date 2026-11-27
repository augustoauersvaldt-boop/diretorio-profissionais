const botao = document.querySelector('#consultarBtn');
const mensagem = document.querySelector('#mensagem');

const nome = document.querySelector('#nome');
const usuario = document.querySelector('#usuario');
const email = document.querySelector('#email');
const telefone = document.querySelector('#telefone');
const site = document.querySelector('#site');

botao.addEventListener('click', async function() {

    mensagem.textContent = 'Carregando...';

    nome.textContent = "";
    usuario.textContent = "";
    email.textContent = "";
    telefone.textContent = "";
    site.textContent = "";

    botao.disabled = true;

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');

        
        if (!response.ok) {
            throw new Error('A API respondeu com erro: ' + response.status);
        }

        const profissional = await response.json();

        nome.textContent = profissional.name;
        usuario.textContent = profissional.username;
        email.textContent = profissional.email;
        telefone.textContent = profissional.phone;
        site.textContent = profissional.website;

        mensagem.textContent = 'Profissional consultado com sucesso!';

    } catch (error) {

        mensagem.textContent = 'Erro ao buscar profissional. Tente novamente mais tarde.';

        console.error('Detalhe do problema:', error);

    } finally {
        botao.disabled = false;
    }

});
