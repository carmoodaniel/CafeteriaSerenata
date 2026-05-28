document.addEventListener("DOMContentLoaded", () => {
    const listaPedidosEl = document.getElementById("lista-pedidos-cozinha");
    const selectOrdenar = document.getElementById("ordenar-pedidos");
    if (selectOrdenar) {
        selectOrdenar.addEventListener("change", carregarPedidos);
    }


    function carregarPedidos() {
        const pedidosJson = localStorage.getItem("pedidosPorMesa");
        const pedidosPorMesa = pedidosJson ? JSON.parse(pedidosJson) : {};

        listaPedidosEl.innerHTML = "";

        const mesas = Object.keys(pedidosPorMesa);
        if (mesas.length === 0) {
            listaPedidosEl.innerHTML = `<div class="alert alert-secondary">Nenhum pedido na cozinha no momento.</div>`;
            return;
        }

        // transforma em lista para poder ordenar
        let listaPedidos = [];
        mesas.forEach(mesa => {
            (pedidosPorMesa[mesa] || []).forEach((item, idx) => {
                listaPedidos.push({ mesa, item, idx });
            });
        });

        // ordena: pendentes primeiro, entregues depois
        listaPedidos.sort((a, b) => {
            const statusA = a.item.status === "entregue" ? 1 : 0;
            const statusB = b.item.status === "entregue" ? 1 : 0;
            return statusA - statusB;
        });

        // exibe os pedidos
        listaPedidos.forEach(({ mesa, item, idx }) => {
            const card = document.createElement("div");
            card.className = "card mb-2 p-2";
            card.style.cursor = "pointer";

            const adicionaisText = (item.adicionais && item.adicionais.length > 0)
                ? item.adicionais.map(a => a.nome || a).join(", ")
                : "-";

            // cor de fundo por status
            let corFundo = "";
            if (item.status === "entregue") {
                corFundo = "background-color: #d4edda;"; // verde claro
            } else {
                corFundo = "background-color: #fff3cd;"; // amarelo claro
            }

            // aplica cor de fundo direto no card
            card.style = `${corFundo} border-radius: 8px;`;

            card.innerHTML = `
    <div class="d-flex justify-content-between align-items-center">
        <div>
            <strong>Mesa:</strong> ${mesa} <br/>
            <strong>Pedido:</strong> ${item.nome || item.produto || item.titulo || "Produto"} <br/>
            <small>Qtd: ${String(item.quantidade || 1).padStart(2, "0")} — Adic.: ${adicionaisText}</small><br/>
            <small class="text-muted">Status: ${item.status || "pendente"}</small>
        </div>  
        <div class="text-end">
            <button class="btn btn-sm btn-outline-dark abrir-pedido" data-mesa="${mesa}" data-idx="${idx}">Abrir</button>
        </div>
    </div>`;


            listaPedidosEl.appendChild(card);
        });
    }



    // abrir pedido ao clicar no botão
    listaPedidosEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".abrir-pedido");
        if (!btn) return;
        const mesa = btn.dataset.mesa;
        const idx = btn.dataset.idx;
        // navega para a página do pedido da cozinha
        window.location.href = `pedidoCozinha.html?mesa=${encodeURIComponent(mesa)}&idx=${encodeURIComponent(idx)}`;
    });

    // primeiro carregamento
    carregarPedidos();

    // atualiza automaticamente a cada 5s
    setInterval(carregarPedidos, 5000);
});



document.addEventListener("DOMContentLoaded", () => {
    function getParam(name) {
        return new URLSearchParams(window.location.search).get(name);
    }
    const mesa = getParam("mesa");
    const idx = Number(getParam("idx"));

    const box = document.getElementById("box-detalhes");
    const titulo = document.getElementById("titulo-pedido");
    const btnEntregue = document.getElementById("btn-entregue");

    const pedidosJson = localStorage.getItem("pedidosPorMesa");
    const pedidosPorMesa = pedidosJson ? JSON.parse(pedidosJson) : {};

    if (!mesa || isNaN(idx) || !pedidosPorMesa[mesa] || !pedidosPorMesa[mesa][idx]) {
        box.innerHTML = `<div class="alert alert-warning">Pedido não encontrado ou já entregue.</div>`;
        btnEntregue.style.display = "none";
        return;
    }

    const item = pedidosPorMesa[mesa][idx];

    // renderiza detalhes
    const adicionaisText = (item.adicionais && item.adicionais.length > 0)
        ? item.adicionais.map(a => (a.nome || a)).join(", ")
        : "-";

    box.innerHTML = `
    <div class="card p-3">
        <p><strong>Mesa:</strong> ${mesa}</p>
        <p><strong>Pedido:</strong> ${item.nome || item.produto || item.titulo || "Produto"}</p>
        <p><strong>Quantidade:</strong> ${String(item.quantidade || 1).padStart(2, "0")}</p>
        <p><strong>Adicionais:</strong> ${adicionaisText}</p>
        <p><strong>Subtotal:</strong> R$ ${(item.subtotal || item.valor || 0).toFixed ? (Number(item.subtotal || item.valor || 0).toFixed(2)) : (item.subtotal || item.valor || 0)}</p>
    </div>
    `;

    btnEntregue.addEventListener("click", () => {
        if (!confirm("Marcar este item como ENTREGUE?")) return;

        // marca status entregue
        pedidosPorMesa[mesa][idx].status = "entregue";
        localStorage.setItem("pedidosPorMesa", JSON.stringify(pedidosPorMesa));

        alert("Pedido marcado como entregue.");
        window.location.href = "cozinha.html";
    });

});
