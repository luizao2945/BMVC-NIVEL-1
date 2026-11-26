<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{titulo}}</title>
    <link rel="stylesheet" href="/static/css/style.css">
</head>
<body>
    <main class="container">
        <header>
            <span class="badge">Arquitetura BMVC • E-commerce</span>
            <h1>{{titulo}}</h1>
            <p class="subtitulo">{{descricao}}</p>
        </header>

        <section class="card">
            <h2>Cadastrar Novo Produto</h2>
            <div class="input-group">
                <input type="text" id="novo-produto-nome" placeholder="Ex: Monitor Ultrawide 29''">
                <input type="number" id="novo-produto-preco" placeholder="Preço (R$)" step="0.01" min="1">
                <button id="btn-adicionar">Cadastrar</button>
            </div>

            <h2>Catálogo Disponível</h2>
            <ul id="lista-produtos">
                % for item in produtos:
                <li class="item-produto" data-preco="{{item['preco']}}">
                    <div class="info-produto">
                        <span class="nome-produto">{{item['nome']}}</span>
                        <span class="preco-produto">R$ {{'%.2f' % item['preco']}}</span>
                    </div>
                    <button class="btn-carrinho" onclick="alternarCarrinho(this)">+ Carrinho</button>
                </li>
                % end
            </ul>

            <div class="resumo-carrinho">
                <p id="contador-carrinho">Carrinho: 0 itens selecionados</p>
                <p id="valor-total">Total: R$ 0.00</p>
            </div>
        </section>

        <footer>
            <button id="btn-tema" class="btn-secundario">Alternar Modo Claro/Escuro</button>
        </footer>
    </main>

    <script src="/static/js/script.js"></script>
</body>
</html>