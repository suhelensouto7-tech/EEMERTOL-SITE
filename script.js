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