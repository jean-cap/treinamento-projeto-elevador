(function () {
    // ------------------------------------------- PAVIMENTOS
    function criarTerreo() {
        const janela = document.createElement('div');
        janela.classList.add('janela');

        const terreo = document.createElement('div');
        terreo.classList.add('terreo');
        terreo.setAttribute('andar', 't');
        terreo.appendChild(janela);

        return terreo;
    }

    function criarAndar(numeroAndar) {
        const porta = document.createElement('div');
        porta.classList.add('porta');

        const andar = document.createElement('div');
        andar.classList.add('andar');
        andar.setAttribute('andar', numeroAndar);
        andar.appendChild(porta);

        return andar;
    }

    function criarPavimentos() {
        const elementosComAndares = document.querySelectorAll('[andares]');
        elementosComAndares.forEach(elemento => {
            const qtde = parseInt(elemento.getAttribute('andares'), 10);

            for (let i = qtde; i > 0; i--) {
                const andar = criarAndar(i);
                elemento.appendChild(andar);
            }

            const terreo = criarTerreo();
            elemento.appendChild(terreo);
        });
    }

    criarPavimentos();

    // ------------------------------------------- ELEVADOR

    function iniciarMovimentacao() {
        const elevador = document.querySelector('.elevador');
        elevador.setAttribute('movimentando', '');
    }

    function finalizarMovimentacao() {
        const elevador = document.querySelector('.elevador');
        elevador.removeAttribute('movimentando');
    }

    function emMovimentacao() {
        const elevador = document.querySelector('.elevador');
        return elevador.hasAttribute('movimentando');
    }

    function obterTamanhoElevador() {
        const terreo = document.querySelector('.terreo');
        return terreo.offsetHeight;
    }

    function obterPosicaoElevador() {
        const elevador = document.querySelector('.elevador');
        return +elevador.style.bottom.replace(/\D/g, '');
    }

    function criarElevador() {
        const poco = document.querySelector('.poco');

        const elevador = document.createElement('div');
        elevador.classList.add('elevador');
        elevador.style.height = `${obterTamanhoElevador()}px`;

        poco.appendChild(elevador);
    }

    function atualizarMostrador(numeroAndar) {
        const mostrador = document.querySelector('.mostrador');
        mostrador.textContent = numeroAndar;
    }

    function aplicarControlesDoElevador() {
        const botoes = document.querySelectorAll('.botao');

        botoes.forEach(botao => {
            const destino = botao.getAttribute('destino');
            botao.addEventListener('click', () => {
                moverElevadorParaAndar(destino);
            });
        });
    }

    function destacarControle(numeroAndar) {
        const botoes = document.querySelectorAll('.botao');

        botoes.forEach(botao => {
            const destino = botao.getAttribute('destino');
            if (destino === numeroAndar) {
                botao.classList.add('destaque');
            } else {
                botao.classList.remove('destaque');
            }
        });
    }

    function moverElevadorParaAndar(numeroAndar) {
        if (emMovimentacao()) {
            return;
        }

        iniciarMovimentacao();

        const numero = numeroAndar === 't' ? 0 : parseInt(numeroAndar, 10);
        const elevador = document.querySelector('.elevador');

        destacarControle(numeroAndar);

        const posicaoInicial = obterPosicaoElevador();
        const posicaoFinal = numero * obterTamanhoElevador();
        const subindo = posicaoFinal > posicaoInicial;

        atualizarMostrador(subindo ? 'Subindo' : 'Descendo');

        let temporizador = setInterval(() => {
            const novaPosicao = obterPosicaoElevador() + (subindo ? 5 : -5);
            const terminouMovimento = subindo ? novaPosicao >= posicaoFinal : novaPosicao <= posicaoFinal;

            elevador.style.bottom = terminouMovimento ? `${posicaoFinal}px` : `${novaPosicao}px`;

            if (terminouMovimento) {
                clearInterval(temporizador);
                finalizarMovimentacao();
                atualizarMostrador(numeroAndar === 't' ? 'Terreo' : `${numeroAndar} Andar`);
            }
        }, 30);
    }

    criarElevador();
    aplicarControlesDoElevador();
})();