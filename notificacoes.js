// Destacar botão ativo no footer baseado na página atual
window.addEventListener('load', () => {
    const footerButtons = document.querySelectorAll('.app-footer button, .app-footer a button');
    footerButtons.forEach(btn => btn.classList.remove('active'));

    const currentPage = window.location.pathname.split("/").pop();
    if(currentPage === "notificacoes.html"){
        document.querySelector('.app-footer button.active')?.classList.remove('active'); // remove se algum estiver ativo
        document.querySelector('.app-footer button:nth-child(3)')?.classList.add('active'); // terceiro botão = notificações
    } else if(currentPage === "eu.html"){
        document.querySelector('.app-footer button:nth-child(4)')?.classList.add('active'); // quarto botão = Eu
    } else {
        document.querySelector('.app-footer button:first-child')?.classList.add('active'); // Início por padrão
    }
});