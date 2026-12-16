(() => {
    const blocoMapa = document.querySelector(".hemocentros-box");
    if (!blocoMapa) return;

    const termoColeta = "unidade de coleta de sangue";
    const botaoAtual = blocoMapa.querySelector(":scope > button");
    const campoLocal = blocoMapa.querySelector(".pesquisa-cidade input[type='text']");
    const botaoPesquisa = blocoMapa.querySelector(".pesquisa-cidade button");
    const avisoStatus = blocoMapa.querySelector("#mensagem-localizacao");

    function abrirMapa(caminhoBusca) {
        const janela = window.open(`https://www.google.com/maps/search/${caminhoBusca}`, "_blank");
        if (!janela && avisoStatus) {
            avisoStatus.textContent = "O navegador bloqueou a nova aba. Permita pop-ups para este site.";
        }
    }

    function localizarPontoAtual() {
        if (!avisoStatus) return;

        if (!navigator.geolocation) {
            avisoStatus.textContent = "Seu navegador não suporta localização.";
            return;
        }

        avisoStatus.textContent = "Buscando sua localização...";

        navigator.geolocation.getCurrentPosition(
            (posicao) => {
                const lat = posicao.coords.latitude;
                const lng = posicao.coords.longitude;
                const termoCodificado = encodeURIComponent(termoColeta);

                avisoStatus.textContent = "Localização encontrada! Abrindo opções próximas...";
                abrirMapa(`${termoCodificado}/@${lat},${lng},14z`);
            },
            () => {
                avisoStatus.textContent =
                    "Não foi possível acessar sua localização. Verifique a permissão do navegador.";
            }
        );
    }

    function buscarProximoPorRegiao() {
        if (!avisoStatus || !campoLocal) return;

        const entradaUsuario = campoLocal.value.trim();

        if (entradaUsuario === "") {
            avisoStatus.textContent = "Digite uma localidade ou CEP para buscar o ponto mais próximo.";
            campoLocal.focus();
            return;
        }

        const consultaProxima = encodeURIComponent(`${termoColeta} mais proximo em ${entradaUsuario}`);
        avisoStatus.textContent = `Buscando ponto mais próximo em "${entradaUsuario}"...`;
        abrirMapa(consultaProxima);
    }

    if (botaoAtual) {
        botaoAtual.addEventListener("click", localizarPontoAtual);
    }

    if (botaoPesquisa) {
        botaoPesquisa.addEventListener("click", buscarProximoPorRegiao);
    }

    if (campoLocal) {
        campoLocal.addEventListener("keydown", (evento) => {
            if (evento.key === "Enter") {
                evento.preventDefault();
                buscarProximoPorRegiao();
            }
        });
    }
})();
document.addEventListener("DOMContentLoaded", function () {
    const inputCidade = document.getElementById("cidade");

    if (inputCidade) {
        inputCidade.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                buscarPorCidade();
            }
        });
    }
});