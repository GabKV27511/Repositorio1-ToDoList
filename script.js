const formulario = document.querySelector ('form');
const inputNovaTarefa = document.getElementById("addTarefa");
const listaDeTarefas = document.querySelector('ul');
const tarefas = [];

/* codigo de criar novas tarefas na pagina e no array */

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();
    
    /* parte para criar e add os dados da nova tarefa ao array "tarefas" */
    const nomeNovaTarefa = inputNovaTarefa.value;
    const novaTarefa = {
        id: Date.now(),
        nome: nomeNovaTarefa,
        concluida: false
    };
    tarefas.push(novaTarefa);

    /* parte para criar uma nova tarefa como elemento HTML*/
    const novaLinha = document.createElement('li');
    novaLinha.dataset.id = novaTarefa.id;
    novaLinha.innerHTML = `
    <input type="checkbox" class="checar-item">
    <span>${nomeNovaTarefa}</span>
    <button class="deletar-tarefa">X</button>
    `;
    listaDeTarefas.appendChild(novaLinha);
    inputNovaTarefa.value = "";

});

/* codigo de deletar e concluir as tarefas */

listaDeTarefas.addEventListener('click', function(evento) {
    const elementoClicado = evento.target;

    if (elementoClicado.classList.contains('deletar-tarefa')){
        const itemPaiLista = elementoClicado.parentElement;
        itemPaiLista.remove();
        
    } else if(elementoClicado.classList.contains('checar-item')){
        const itemPaiLista = elementoClicado.parentElement;
        const idCheckbox = Number(itemPaiLista.dataset.id);
        /*aqui, foi add a funcao Number pq o id criado la na linha 14 é do tipo Number, mas o HTML armazsena os valores dos atributos data-* (como o id gerado) como texto, ou seja, como strings. ent, pra corrigir essa coisa do HTML, add-se a funcao Number antes do id pra retorna-lo ao tipo Number*/
        
        const tarefaEncontrada = tarefas.find(function(tarefa) {
            return tarefa.id === idCheckbox;
        });

        if (tarefaEncontrada) {
        tarefaEncontrada.concluida = elementoClicado.checked;
        }
        console.log(tarefas);

        /* parte de mudar o desing da tarefa quando concluida */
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