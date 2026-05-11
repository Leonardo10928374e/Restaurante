let itensMenu = [];

function entrar() {
    document.getElementById('tela-inicial').classList.add('hidden');
    document.getElementById('container-menu').classList.remove('hidden');
}

function mostrarFormulario() {
    document.getElementById('form-cadastro').classList.toggle('hidden');
}

function salvarItem() {
    const tipo = document.getElementById('tipo').value;
    const nome = document.getElementById('nome').value;
    const preco = document.getElementById('preco').value;

    if (nome && preco) {
        itensMenu.push({ tipo, nome, preco });
        alert("Item cadastrado com sucesso!");
        // Limpar os campos
        document.getElementById('nome').value = "";
        document.getElementById('preco').value = "";
        document.getElementById('form-cadastro').classList.add('hidden');
    } else {
        alert("Preencha todos os campos!");
    }
}

function listar(filtro) {
    const exibicao = document.getElementById('exibicao');
    exibicao.innerHTML = `<h3>Lista de Itens:</h3>`;

    let listaFiltrada = itensMenu;

    if (filtro !== 'todos') {
        listaFiltrada = itensMenu.filter(item => item.tipo === filtro);
    }

    if (listaFiltrada.length === 0) {
        exibicao.innerHTML += "<p>Nenhum item encontrado.</p>";
        return;
    }

    const ul = document.createElement('ul');
    listaFiltrada.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `[${item.tipo}] ${item.nome} - R$ ${item.preco}`;
        ul.appendChild(li);
    });
    exibicao.appendChild(ul);
}

function sair() {
    // Limpar a tela e mostra a mensagem de fechamento
    document.body.innerHTML = `
        <div style="margin-top: 50px;">
            <h1>Aplicativo Fechado.</h1>
            <p>Até a próxima!</p>
            <button onclick="location.reload()">Abrir novamente</button>
        </div>
    `;
    console.log("Você fechou o aplicativo.");
}