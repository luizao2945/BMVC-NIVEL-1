from bottle import Bottle, run, static_file
from controllers.home_controller import HomeController

app = Bottle()
home_controller = HomeController()

# Rota principal
@app.route('/')
def index():
    return home_controller.index()

# Rota para servir arquivos estáticos (CSS e JS)
@app.route('/static/<filepath:path>')
def server_static(filepath):
    return static_file(filepath, root='./static')

if __name__ == '__main__':
    run(app, host='localhost', port=8080, debug=True, reloader=True)