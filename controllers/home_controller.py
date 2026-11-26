from bottle import template
from models.meta_model import MetaModel

class HomeController:
    def __init__(self):
        self.model = MetaModel()

    def index(self):
        dados = self.model.obter_dados()
        return template('views/index.tpl', **dados)