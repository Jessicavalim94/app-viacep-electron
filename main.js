const { app,BrowserWindow} = require('electron')

function criarJanela (){
    const janela = new BrowserWindow ({
    height: 800,
    width: 600,
    
})

    janela.loadFile('index.html')

}
app.whenReady().then(criarJanela)