const contadores = document.querySelectorAll("[data-count]");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const contador = entry.target;
            const valorFinal = Number(contador.dataset.count);
            const duracao = 1500;
            const inicio = performance.now();

            function animar(tempoAtual) {

                const progresso = Math.min(
                    (tempoAtual - inicio) / duracao,
                    1
                );

                const valorAtual = Math.floor(
                    valorFinal * progresso
                );

                contador.textContent = valorAtual.toLocaleString("pt-BR");
                if (progresso < 1) {
                    requestAnimationFrame(animar);
                } else {
                    contador.textContent = valorFinal.toLocaleString("pt-BR");
                }
            }

            requestAnimationFrame(animar);

            observer.unobserve(contador);
        }
    });

}, {
    threshold: 0.3
});

contadores.forEach((contador) => {
    observer.observe(contador);
});

function enviarWhats(event) {

    event.preventDefault();


    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const empresa = document.getElementById('empresa').value;
    const telefoneUsuario = document.getElementById('telefone').value;
    const mensagem = document.getElementById('mensagem').value;
    const numeroDestino = '5515997274822';


    const texto = `Olá! Me chamo *${nome}*.

*Mensagem:* ${mensagem}

*Dados de contato:*
- *E-mail:* ${email}
- *Instituição/Empresa:* ${empresa}
- *Telefone:* ${telefoneUsuario}`;

    const msgFormatada = encodeURIComponent(texto);
    const url = `https://wa.me/${numeroDestino}?text=${msgFormatada}`;
    window.open(url, '_blank');
}

const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach(item => {

    const header = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');

    header.addEventListener('click', () => {

        const isActive = item.classList.contains('active');

        accordionItems.forEach(otherItem => {
            otherItem.classList.remove('active');
            otherItem.querySelector('.accordion-content').style.maxHeight = null;
        });

        if (!isActive) {
            item.classList.add('active');
            content.style.maxHeight = content.scrollHeight + 'px';
        }

    });

});

document.addEventListener("DOMContentLoaded", function () {

    const autoTexts = document.querySelectorAll(
        "h1, h2, h3, h4, h5, h6, p"
    );

    const filtered = Array.from(autoTexts).filter(el =>
        !el.closest(".no-reveal")
    );

    filtered.forEach(el => el.classList.add("reveal-text"));

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                obs.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.2
    });

    filtered.forEach(el => observer.observe(el));

});
