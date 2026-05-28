// ---------- Auto-scroll ----------
let ____produtos_loaded_count = 0;
document.addEventListener('produtoCarregado', () => {
  ____produtos_loaded_count++;
  // rola para o selecionado
  if (____produtos_loaded_count === 4) {
    const hash = window.location.hash;
    if (!hash) return;
    setTimeout(() => {
      const alvo = document.querySelector(hash);
      if (alvo) {
        try { alvo.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        catch (e) { alvo.scrollIntoView(); }
      }
    }, 50);
  }
});
// ---------- Auto-scroll ----------

// ----------------------
// LISTA DE SALGADOS
// ----------------------
async function carregarSalgados() {
  try {
    const response = await fetch("JSON/produtos.json");
    if (!response.ok) throw new Error("Erro ao carregar produtos.json");

    const data = await response.json();
    const salgados = data.salgados.produtos;

    const container = document.getElementById("lista-salgados");

    salgados.forEach(produto => {
      const card = document.createElement("div");
      card.className = "mb-3";
      card.style.maxWidth = "540px";
      card.innerHTML = `
        <hr>
        <a href="produto.html" class="text-decoration-none">
          <div class="row g-0 align-items-center">
            <div class="col-auto">
              <img src="${produto.imagem}" class="rounded" alt="${produto.nome}"
                  style="width:100px; height:100px; object-fit:cover;">
            </div>
            <div class="col ms-3">
              <div class="card-body bs-title">
                <h5 class="card-title">${produto.nome}</h5>
                <p class="card-text">${produto.descricao}</p>
                <p class="card-text">R$ ${produto.valor.toFixed(2).replace('.', ',')}</p>
              </div>
            </div>
          </div>
        </a>
        <hr>
      `;

      // salva produto selecionado no localStorage
      const link = card.querySelector("a");
      link.addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.setItem("produtoSelecionado", produto.id);
        localStorage.setItem("categoriaSelecionada", "salgados");
        window.location.href = "produto.html";
      });

      container.appendChild(card);
    });

  } catch (error) {
    console.error(error);
    document.getElementById("lista-salgados").innerHTML = "<p>Erro ao carregar produtos.</p>";
  }

  document.dispatchEvent(new Event('produtoCarregado'));

}

document.addEventListener("DOMContentLoaded", carregarSalgados);
document.dispatchEvent(new Event('produtoCarregado'));


//-----------------------
// Sobremesas
//----------------------
async function carregarSobremesas() {
  try {
    const response = await fetch("JSON/produtos.json");
    if (!response.ok) throw new Error("Erro ao carregar produtos.json");

    const data = await response.json();
    const sobremesas = data.sobremesas.produtos;

    const container = document.getElementById("lista-sobremesas");

    sobremesas.forEach(produto => {
      const card = document.createElement("div");
      card.className = "mb-3";
      card.style.maxWidth = "540px";
      card.innerHTML = `
        <hr>
        <a href="produto.html" class="text-decoration-none">
          <div class="row g-0 align-items-center">
            <div class="col-auto">
              <img src="${produto.imagem}" class="rounded" alt="${produto.nome}"
                  style="width:100px; height:100px; object-fit:cover;">
            </div>
            <div class="col ms-3">
              <div class="card-body bs-title">
                <h5 class="card-title">${produto.nome}</h5>
                <p class="card-text">${produto.descricao}</p>
                <p class="card-text">R$ ${produto.valor.toFixed(2).replace('.', ',')}</p>
              </div>
            </div>
          </div>
        </a>
        <hr>
      `;

      // salva produto selecionado no localStorage
      const link = card.querySelector("a");
      link.addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.setItem("produtoSelecionado", produto.id);
        localStorage.setItem("categoriaSelecionada", "sobremesas");
        window.location.href = "produto.html";
      });

      container.appendChild(card);
    });

  } catch (error) {
    console.error(error);
    document.getElementById("lista-sobremesas").innerHTML = "<p>Erro ao carregar produtos.</p>";
  }

  document.dispatchEvent(new Event('produtoCarregado'));

}

document.addEventListener("DOMContentLoaded", carregarSobremesas);


//-----------------------
// Cafes
//----------------------
async function carregarCafes() {
  try {
    const response = await fetch("JSON/produtos.json");
    if (!response.ok) throw new Error("Erro ao carregar produtos.json");

    const data = await response.json();
    const cafes = data.cafes.produtos;

    const container = document.getElementById("lista-cafes");

    cafes.forEach(produto => {
      const card = document.createElement("div");
      card.className = "mb-3";
      card.style.maxWidth = "540px";
      card.innerHTML = `
        <hr>
        <a href="produto.html" class="text-decoration-none">
          <div class="row g-0 align-items-center">
            <div class="col-auto">
              <img src="${produto.imagem}" class="rounded" alt="${produto.nome}"
                  style="width:100px; height:100px; object-fit:cover;">
            </div>
            <div class="col ms-3">
              <div class="card-body bs-title">
                <h5 class="card-title">${produto.nome}</h5>
                <p class="card-text">${produto.descricao}</p>
                <p class="card-text">R$ ${produto.valor.toFixed(2).replace('.', ',')}</p>
              </div>
            </div>
          </div>
        </a>
        <hr>
      `;

      // salva produto selecionado no localStorage
      const link = card.querySelector("a");
      link.addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.setItem("produtoSelecionado", produto.id);
        localStorage.setItem("categoriaSelecionada", "cafes");
        window.location.href = "produto.html";
      });

      container.appendChild(card);
    });

  } catch (error) {
    console.error(error);
    document.getElementById("lista-cafes").innerHTML = "<p>Erro ao carregar produtos.</p>";
  }

  document.dispatchEvent(new Event('produtoCarregado'));

}

document.addEventListener("DOMContentLoaded", carregarCafes);


//-----------------------
// Bebidas
//----------------------
async function carregarBebidas() {
  try {
    const response = await fetch("JSON/produtos.json");
    if (!response.ok) throw new Error("Erro ao carregar produtos.json");

    const data = await response.json();
    const bebidas = data.bebidas.produtos;

    const container = document.getElementById("lista-bebidas");

    bebidas.forEach(produto => {
      const card = document.createElement("div");
      card.className = "mb-3";
      card.style.maxWidth = "540px";
      card.innerHTML = `
        <hr>
        <a href="produto.html" class="text-decoration-none">
          <div class="row g-0 align-items-center">
            <div class="col-auto">
              <img src="${produto.imagem}" class="rounded" alt="${produto.nome}"
                  style="width:100px; height:100px; object-fit:cover;">
            </div>
            <div class="col ms-3">
              <div class="card-body bs-title">
                <h5 class="card-title">${produto.nome}</h5>
                <p class="card-text">${produto.descricao}</p>
                <p class="card-text">R$ ${produto.valor.toFixed(2).replace('.', ',')}</p>
              </div>
            </div>
          </div>
        </a>
        <hr>
      `;

      // salva produto selecionado no localStorage
      const link = card.querySelector("a");
      link.addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.setItem("produtoSelecionado", produto.id);
        localStorage.setItem("categoriaSelecionada", "bebidas");
        window.location.href = "produto.html";
      });

      container.appendChild(card);
    });

  } catch (error) {
    console.error(error);
    document.getElementById("lista-bebidas").innerHTML = "<p>Erro ao carregar produtos.</p>";
  }

  document.dispatchEvent(new Event('produtoCarregado'));

}

document.addEventListener("DOMContentLoaded", carregarBebidas);

// ----------------------
// DETALHE DO PRODUTO
// ----------------------
async function carregarProduto() {
  const id = localStorage.getItem("produtoSelecionado");
  const categoria = localStorage.getItem("categoriaSelecionada") || "salgados" || "bebidas" || "sobremesas" || "cafes";

  if (!id) {
    document.getElementById("produto-detalhe").innerHTML = "<p>Nenhum produto selecionado.</p>";
    return;
  }

  try {
    const response = await fetch("JSON/produtos.json");
    if (!response.ok) throw new Error("Erro ao carregar produtos.json");
    const data = await response.json();

    const categoriaData = data[categoria];
    const produto = categoriaData.produtos.find(p => p.id === id);

    if (!produto) {
      document.getElementById("produto-detalhe").innerHTML = "<p>Produto não encontrado.</p>";
      return;
    }

    // monta HTML do detalhe
    const container = document.getElementById("produto-detalhe");
    container.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}" class="rounded mb-3" style="width:150px;height:150px;object-fit:cover;">
      <h2>${produto.nome}</h2>
      <p>${produto.descricao}</p>

      <h5 class="mt-4">Adicionais:</h5>
      <div id="lista-adicionais" class="text-start mt-3"></div>

      <button id="btn-add-carrinho" class="btn btn-primary mt-4">Adicionar Carrinho</button>
    `;

    // renderiza adicionais
    const listaAdicionais = document.getElementById("lista-adicionais");
    categoriaData.adicionais.forEach(adicional => {
      const item = document.createElement("div");
      item.className = "d-flex justify-content-between align-items-center border-top py-2";
      item.innerHTML = `
        <span>${adicional.nome}</span>
        <div class="d-flex align-items-center gap-2">
          <button class="btn btn-sm btn-outline-secondary menos">-</button>
          <span class="qtd">0</span>
          <button class="btn btn-sm btn-outline-secondary mais">+</button>
          <span class="text-muted">R$ ${adicional.valor.toFixed(2).replace('.', ',')}</span>
        </div>
      `;

      const qtdSpan = item.querySelector(".qtd");
      let qtd = 0;
      item.querySelector(".menos").addEventListener("click", () => {
        if (qtd > 0) {
          qtd--;
          qtdSpan.textContent = qtd;
        }
      });
      item.querySelector(".mais").addEventListener("click", () => {
        qtd++;
        qtdSpan.textContent = qtd;
      });

      listaAdicionais.appendChild(item);
    });

    // ----------------------
    // BOTÃO ADICIONAR CARRINHO 
    // ----------------------
    const btnAdd = document.getElementById("btn-add-carrinho");
    btnAdd.addEventListener("click", () => {
      const produtoCarrinho = {
        id: produto.id,
        nome: produto.nome,
        valor: produto.valor,
        imagem: produto.imagem,
        adicionais: [],
        quantidade: 1
      };

      // pega adicionais escolhidos
      const adicionaisEls = document.querySelectorAll("#lista-adicionais > div");
      adicionaisEls.forEach((el, index) => {
        const qtd = parseInt(el.querySelector(".qtd").textContent);
        if (qtd > 0) {
          const adicional = categoriaData.adicionais[index];
          produtoCarrinho.adicionais.push({
            id: adicional.id,
            nome: adicional.nome,
            valor: adicional.valor,
            quantidade: qtd
          });
        }
      });

      // busca carrinho existente
      let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
      carrinho.push(produtoCarrinho);

      // salva
      localStorage.setItem("carrinho", JSON.stringify(carrinho));

      alert("Produto adicionado ao carrinho!");
      window.location.href = "carrinho.html";
    });

  } catch (err) {
    console.error(err);
    document.getElementById("produto-detalhe").innerHTML = "<p>Erro ao carregar produto.</p>";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("produto-detalhe")) {
    carregarProduto();
  }
});

// -----------
// CARRINHO
// -----------
document.addEventListener("DOMContentLoaded", () => {
  const listaCarrinho = document.getElementById("lista-carrinho");
  const totalGeralEl = document.getElementById("total-geral");

  if (!listaCarrinho || !totalGeralEl) return;

  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  let totalGeral = 0;

  if (carrinho.length === 0) {
    listaCarrinho.innerHTML = "<p>Carrinho vazio.</p>";
    return;
  }

  carrinho.forEach(item => {
    let subtotal = item.valor * item.quantidade;

    // adicionais
    if (item.adicionais && item.adicionais.length > 0) {
      item.adicionais.forEach(ad => {
        const valorAdicional = ad.valor * ad.quantidade;
        subtotal += valorAdicional;
      });
    }

    const card = document.createElement("div");
    card.className = "card mb-3 bs-background";
    card.innerHTML = `
  <div class="row g-0 align-items-center p-2 ">
    <div class="col-auto">
      <img src="${item.imagem}" class="rounded" style="width:80px; height:80px; object-fit:cover;">
    </div>
    <div class="col ms-3">
      <h6>${item.nome}</h6>
      <div class="text-muted adicionais"></div>
      <p class="fw-bold">Subtotal: R$ ${subtotal.toFixed(2).replace('.', ',')}</p>
    </div>
  </div>
`;

    // lista dos adicionais 
    const adicionaisDiv = card.querySelector(".adicionais");
    if (item.adicionais && item.adicionais.length > 0) {
      item.adicionais.forEach(ad => {
        const valorAdicional = ad.valor * ad.quantidade;
        const linha = document.createElement("div");
        linha.textContent = `${ad.nome} (x${ad.quantidade}) - R$ ${valorAdicional.toFixed(2).replace('.', ',')}`;
        adicionaisDiv.appendChild(linha);
      });
    }
    totalGeral += subtotal;
    listaCarrinho.appendChild(card);
  });

  totalGeralEl.textContent = totalGeral.toFixed(2).replace('.', ',');

  // === envio do pedido para a mesa ===
  const mesaInput = document.getElementById("numero-mesa");
  const btnEnviar = document.getElementById("btn-enviar");
  if (btnEnviar) {
    btnEnviar.addEventListener("click", () => {
      const mesa = mesaInput ? mesaInput.value.trim() : "";
      if (!mesa) {
        alert("Digite o número da mesa correta antes de enviar o pedido!");
        return;
      }

      const numeroMesa = Number(mesa);

      if (isNaN(numeroMesa) || numeroMesa < 1 || numeroMesa > 12) {
        alert("Digite um número de mesa válido (de 1 a 12)!");
        return;
      }

      // le o carrinho
      const carrinhoJson = localStorage.getItem("carrinho");
      const carrinho = carrinhoJson ? JSON.parse(carrinhoJson) : null;
      if (!carrinho || !Array.isArray(carrinho) || carrinho.length === 0) {
        alert("Carrinho vazio. Adicione itens antes de enviar o pedido.");
        return;
      }

      // nome, quantidade, preco, subtotal, adicionais
      const itensParaSalvar = carrinho.map(item => {
        // obtem valores 
        const quantidade = Number(item.quantidade ?? 1);
        const valorUnitario = Number(item.valor ?? item.preco ?? 0);
        // recalcula subtotal 
        let subtotal = valorUnitario * quantidade;
        if (item.adicionais && Array.isArray(item.adicionais)) {
          item.adicionais.forEach(ad => {
            subtotal += Number(ad.valor ?? 0) * (Number(ad.quantidade ?? 0) || 1);
          });
        }
        return {
          id: item.id ?? null,
          nome: item.nome ?? item.titulo ?? "Item",
          quantidade,
          valorUnitario: Number(valorUnitario.toFixed(2)),
          adicionais: item.adicionais ?? [],
          subtotal: Number(subtotal.toFixed(2)),
          imagem: item.imagem ?? ""
        };
      });

      // lê estrutura existente de pedidos por mesa
      const pedidosJson = localStorage.getItem("pedidosPorMesa");
      const pedidosPorMesa = pedidosJson ? JSON.parse(pedidosJson) : {};

      // adiciona itens na mesa
      if (!pedidosPorMesa[mesa]) {
        pedidosPorMesa[mesa] = itensParaSalvar;
      } else {
        // concatena os itens 
        pedidosPorMesa[mesa] = pedidosPorMesa[mesa].concat(itensParaSalvar);
      }

      // salva de novo
      localStorage.setItem("pedidosPorMesa", JSON.stringify(pedidosPorMesa));

      // limpa o carrinho
      localStorage.removeItem("carrinho");

      // Volta pagina inicial
      alert(`Pedido enviado para a mesa ${mesa}!`);
      window.location.href = "index.html";
    });
  }

  
  


});


