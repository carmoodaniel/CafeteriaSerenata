document.addEventListener("DOMContentLoaded", () => {

    // Função para buscar os dados e renderizar as mesas
    function renderizarMesas() {
        const container = document.getElementById("mesas-container");
        if (!container) return;

        // Limpa o conteudo atual do container antes de renderizar novamente
        container.innerHTML = ''; 

        const totalMesas = 12; // ajuste se quiser mais mesas
        
        // Busca os dados ATUALIZADOS do localStorage
        const pedidosPorMesa = JSON.parse(localStorage.getItem("pedidosPorMesa")) || {}; 

        for (let i = 1; i <= totalMesas; i++) {
            const numero = String(i);
            const estaOcupada = Array.isArray(pedidosPorMesa[numero]) && pedidosPorMesa[numero].length > 0;

            const col = document.createElement("div");
            col.className = "col mb-4";

            const card = document.createElement("div");
            card.className = `card h-100 ${estaOcupada ? "border-danger" : "border-success"}`;

            card.innerHTML = `
            <div class="card-body d-flex flex-column justify-content-between">
                <div>
                    <h5 class="card-title">Mesa ${numero}</h5>
                    <p class="card-text ${estaOcupada ? "text-danger" : "text-success"}">
                    ${estaOcupada ? "Ocupada" : "Livre"}
                    </p>
                </div>
                <div class="mt-2 d-flex justify-content-between">
                    <button class="btn btn-sm btn-outline-primary abrir-mesa" data-mesa="${numero}">
                    Abrir
                    </button>
                    <button class="btn btn-sm btn-outline-secondary ver-itens" data-mesa="${numero}">
                    Itens (${estaOcupada ? pedidosPorMesa[numero].length : 0})
                    </button>
                </div>
            </div>
            `;

            col.appendChild(card);
            container.appendChild(col);
        }
    }

    // Chamada para renderizar as mesas ao carregar a página
    renderizarMesas();

    // Define o auto-refresh a cada 3 segundos
    setInterval(renderizarMesas, 3000); 

    // O código de evento de clique permanece fora da função de renderização
    const container = document.getElementById("mesas-container");
    if (!container) return;

    // clique abrir vai para pedidos Mesa
    container.addEventListener("click", (e) => {
        const btn = e.target.closest(".abrir-mesa");
        if (!btn) return;
        const mesa = btn.getAttribute("data-mesa");

        // salva a mesa selecionada para que pedidosMesa.js consiga ler
        localStorage.setItem("mesaSelecionada", mesa);

        // navega para a página de pedidos 
        window.location.href = `pedidosMesa.html?mesa=${mesa}`;
    });
});