class MetaModel:
    def __init__(self):
        self.titulo_loja = "TechStore — Mini Loja de Eletrônicos"
        self.descricao = "Catálogo interativo desenvolvido com Bottle em arquitetura MVC para gerenciamento de produtos e simulação de carrinho."
        self.produtos_iniciais = [
            {"nome": "Fone Bluetooth Noise Cancelling", "preco": 249.90},
            {"nome": "Teclado Mecânico RGB Switch Blue", "preco": 319.00},
            {"nome": "Mouse Gamer Sem Fio 16000 DPI", "preco": 189.50}
        ]

    def obter_dados(self):
        return {
            "titulo": self.titulo_loja,
            "descricao": self.descricao,
            "produtos": self.produtos_iniciais
        }