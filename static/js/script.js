document.addEventListener("DOMContentLoaded", () => {
    const inputNome = document.getElementById("novo-produto-nome");
    const inputPreco = document.getElementById("novo-produto-preco");
    const btnAdicionar = document.getElementById("btn-adicionar");
    const listaProdutos = document.getElementById("lista-produtos");
    const btnTema = document.getElementById("btn-tema");

    btnAdicionar.addEventListener("click", () => {
        const nome = inputNome.value.trim();
        const preco = parseFloat(inputPreco.value);

        if (!nome || isNaN(preco) || preco <= 0) {
            alert("Preencha o nome do eletrônico e um preço válido!");
            return;
        }

        const li = document.createElement("li");
        li.className = "item-produto";
        li.setAttribute("data-preco", preco.toFixed(2));
        li.innerHTML = `
            <div class="info-produto">
                <span class="nome-produto">${nome}</span>
                <span class="preco-produto">R$ ${preco.toFixed(2)}</span>
            </div>
            <button class="btn-carrinho" onclick="alternarCarrinho(this)">+ Carrinho</button>
        `;
        listaProdutos.appendChild(li);

        inputNome.value = "";
        inputPreco.value = "";
        atualizarResumoCarrinho();
    });

    btnTema.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });

    atualizarResumoCarrinho();
});

function alternarCarrinho(botao) {
    const item = botao.parentElement;
    item.classList.toggle("no-carrinho");

    if (item.classList.contains("no-carrinho")) {
        botao.textContent = "Remover";
    } else {
        botao.textContent = "+ Carrinho";
    }

    atualizarResumoCarrinho();
}

function atualizarResumoCarrinho() {
    const selecionados = document.querySelectorAll(".item-produto.no-carrinho");
    let total = 0;

    selecionados.forEach((item) => {
        total += parseFloat(item.getAttribute("data-preco"));
    });

    document.getElementById("contador-carrinho").textContent =
        `Carrinho: ${selecionados.length} ${selecionados.length === 1 ? "item selecionado" : "itens selecionados"}`;

    document.getElementById("valor-total").textContent =
        `Total: R$ ${total.toFixed(2)}`;
}