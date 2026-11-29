const formulario = document.querySelector ('form');
const inputNovaTarefa = document.getElementById("addTarefa");
const listaDeTarefas = document.querySelector('ul');
const tarefas = [];

/* codigo de criar novas tarefas na pagina e no array */

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();
    const nomeNovaTarefa = inputNovaTarefa.value;
    const novaLinha = document.createElement('li');
    novaLinha.innerHTML = `
    <input type="checkbox" class="checar-item">
    <span>${nomeNovaTarefa}</span>
    <button class="deletar-tarefa">X</button>
    `;
    listaDeTarefas.appendChild(novaLinha);
    inputNovaTarefa.value = "";

    /* parte para o array tarefas */
    const novaTarefa = {
        nome: nomeNovaTarefa,
        concluida: false
    };
    tarefas.push(novaTarefa);
    console.log (tarefas)
});

/* codigo de deletar e concluir as tarefas */

listaDeTarefas.addEventListener('click', function(evento) {
    const elementoClicado = evento.target;

    if (elementoClicado.classList.contains('deletar-tarefa')){
        const itemPaiLista = elementoClicado.parentElement;
        itemPaiLista.remove();
    } else if(elementoClicado.classList.contains('checar-item')){
        const itemPaiLista = elementoClicado.parentElement;
        const textoTarefa = itemPaiLista.querySelector('span');
        textoTarefa.classList.toggle('tarefaConcluida');
    }
});

/* código da data */

const data = new Date();
const dia = data.getDate().toString().padStart(2, '0');
const mes = (data.getMonth() + 1).toString().padStart(2, '0');
const ano = data.getFullYear();

const dataFormato = `${dia}/${mes}/${ano}`;

const dataNaPagina = document.querySelector('.data-de-hj');

dataNaPagina.innerText = dataFormato;
