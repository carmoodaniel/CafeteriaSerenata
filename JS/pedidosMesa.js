document.addEventListener("DOMContentLoaded", () => {
    function getQueryParam(name) {
        const params = new URLSearchParams(window.location.search);
        return params.get(name);
    }

    //  obtem a mesa do localStorage 
    let mesa = localStorage.getItem("mesaSelecionada") || getQueryParam("mesa");
    mesa = String(mesa || "").trim();

    
    const tituloMesaEl = document.getElementById("titulo-mesa");
    const listaPedidosEl = document.getElementById("lista-pedidos");
    const totalEl = document.getElementById("total-pedidos");
    const finalizarBtn = document.getElementById("finalizar-mesa");

    // verifica mesa
    if (!mesa) {
        alert("Nenhuma mesa selecionada.");
        window.location.href = "mesas.html";
        return;
    }

    if (!listaPedidosEl || !totalEl) {
        console.error("Erro: Elementos HTML obrigatórios não encontrados.");
        return;
    }

    //  Atualiza o titulo da página
    if (tituloMesaEl) tituloMesaEl.textContent = `Pedidos - Mesa ${mesa}`;

    //  Busca pedidos no localStorage
    let pedidosPorMesa = JSON.parse(localStorage.getItem("pedidosPorMesa")) || {};
    let pedidosMesa = pedidosPorMesa[mesa] || [];

    // Limpa a lista antes de popular
    listaPedidosEl.innerHTML = "";

    //  Caso não haja pedidos
    if (pedidosMesa.length === 0) {
        listaPedidosEl.innerHTML = `<li class="list-group-item text-center text-muted">Nenhum pedido encontrado.</li>`;
    } else {
        pedidosMesa.forEach((it, idx) => {
            const li = document.createElement("li");
            li.className = "list-group-item d-flex justify-content-between align-items-start";

            // Texto
            const nomeProduto = document.createElement("div");
            const nome = document.createElement("strong");
            nome.textContent = it.nome || "Item sem nome";
            const qtd = document.createElement("small");
            qtd.className = "text-muted";
            qtd.textContent = ` x${Number(it.quantidade ?? 1)}`;
            nomeProduto.appendChild(nome);
            nomeProduto.appendChild(document.createTextNode(" "));
            nomeProduto.appendChild(qtd);

            // Adicionais
            let adicionaisDiv = null;
            if (it.adicionais && it.adicionais.length > 0) {
                adicionaisDiv = document.createElement("div");
                adicionaisDiv.className = "small text-muted";
                adicionaisDiv.textContent = it.adicionais
                    .map(a => `${a.nome} x${a.quantidade || 1}`)
                    .join(", ");
            }

            // Preço e subtotal
            const precoUnit = parseFloat(it.valorUnitario ?? it.valor ?? 0) || 0;
            const quantidade = parseInt(it.quantidade ?? 1);
            const subtotal = parseFloat(it.subtotal) || (precoUnit * quantidade);

            // Coluna de valores e botão
            const divRight = document.createElement("div");
            divRight.className = "text-end";

            const valorSpan = document.createElement("div");
            valorSpan.innerHTML = `<strong>${subtotal.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}</strong>`;

            const btnRemover = document.createElement("button");
            btnRemover.className = "btn btn-sm btn-outline-danger mt-2 remover-item";
            btnRemover.dataset.idx = idx;
            btnRemover.textContent = "Remover";

            divRight.appendChild(valorSpan);
            divRight.appendChild(btnRemover);

            // Monta item final
            const leftDiv = document.createElement("div");
            leftDiv.appendChild(nomeProduto);
            if (adicionaisDiv) leftDiv.appendChild(adicionaisDiv);

            li.appendChild(leftDiv);
            li.appendChild(divRight);

            listaPedidosEl.appendChild(li);
        });
    }

    //  Calcula total
    const total = pedidosMesa.reduce((acc, it) => {
        const precoUnit = parseFloat(it.valorUnitario ?? it.valor ?? 0) || 0;
        const quantidade = parseInt(it.quantidade ?? 1);
        const subtotal = parseFloat(it.subtotal) || (precoUnit * quantidade);
        return acc + subtotal;
    }, 0);

    totalEl.textContent = total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

    //  remover item
    listaPedidosEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".remover-item");
        if (!btn) return;
        const idx = Number(btn.dataset.idx);
        if (isNaN(idx)) return;

        if (!confirm("Remover este item?")) return;

        pedidosMesa.splice(idx, 1);
        pedidosPorMesa[mesa] = pedidosMesa;
        localStorage.setItem("pedidosPorMesa", JSON.stringify(pedidosPorMesa));

        // Atualiza lista sem recarregar a página
        btn.closest("li").remove();

        // Atualiza total
        const novoTotal = pedidosMesa.reduce((acc, it) => {
            const precoUnit = parseFloat(it.valorUnitario ?? it.valor ?? 0) || 0;
            const quantidade = parseInt(it.quantidade ?? 1);
            const subtotal = parseFloat(it.subtotal) || (precoUnit * quantidade);
            return acc + subtotal;
        }, 0);
        totalEl.textContent = novoTotal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

        if (pedidosMesa.length === 0) {
            listaPedidosEl.innerHTML = `<li class="list-group-item text-center text-muted">Nenhum pedido encontrado.</li>`;
        }
    });

    //  Finalizar mesa
    finalizarBtn.addEventListener("click", (e) => {
    e.preventDefault();      //  impede submit duplo
    e.stopPropagation();     //  impede duplicação de evento
    if (!confirm(`Finalizar (limpar) a mesa ${mesa}?`)) return;

    delete pedidosPorMesa[mesa];
    localStorage.setItem("pedidosPorMesa", JSON.stringify(pedidosPorMesa));

    alert("Mesa finalizada.");
    setTimeout(() => window.location.href = "mesas.html", 200);
    }, { once: true });
});