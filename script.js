
 let tarefas = []
 mensagem = document.getElementById("mensagem")

 function adicionarTarefa() {
    
    //RECEBENDO O INPUT DAS TAREFAS E VERIFICA SE O INPUT ESTÁ VAZIO OU SOMENTE COM ESPAÇOS
    const inputTarefas = document.getElementById("inputTarefas")
    let tarefa = inputTarefas.value.trim()
    
    //SE O VALOR FOR DIFERENTE DE VAZIO OU SOMENTE ESPAÇOS ENTRA NO IF
    if (tarefa !== ""){
        //INSERIR O VALOR NO ARRAY
        tarefas.push(tarefa)
        
        //MENSAGEM  QUE APARECE APÓS ADICIONAR TAREFA
        let mensagemSucesso = "Tarefa adicionada com sucesso!";
        mensagem.style.color = '#28A745'
        mensagem.textContent = mensagemSucesso

        renderizarTarefas()
    } else {
        //MENSAGEM QUE IRÁ APARECER SE DEIXAR O CAMPO VAZIO OU SOMENTE COM ESPAÇOS
        let mensagemErro = "Por favor, adicione uma tarefa válida!"
        mensagem.style.color = '#A34743'
        mensagem.textContent = mensagemErro

    }
    //LIMPANDO O INPUT
    inputTarefas.value = ""
}

function renderizarTarefas(){
 //ADICIONANDO AS TAREFAS NA LISTA CRIANDO O LI
    const listaTarefas = document.getElementById("listaTarefas")
    //LIMPANDO A LISTA PARA NÃO DUPLICAR
    listaTarefas.innerHTML = ""

    for(let i = 0 ; i < tarefas.length; i++){
        let novaTarefa = document.createElement("li")
        
        //ADICIOANDO O VALOR NO LI
        novaTarefa.textContent = tarefas[i]
        
        //CRIANDO O BOTÃO REMOVER
        let botaoRemover = document.createElement("button")
        botaoRemover.className = "remover"
        botaoRemover.textContent = "Remover"
        botaoRemover.onclick = () => removerTarefa(i)
        novaTarefa.appendChild(botaoRemover)

        //CRIANDO O BOTÃO EDITAR
        let botaoEditar = document.createElement("button")
        botaoEditar.className = "editar"
        botaoEditar.textContent = "Editar"
        botaoEditar.onclick = () => editarTarefa(i)
        novaTarefa.appendChild(botaoEditar)
        
        
        
        //CRIANDO OS LI
        listaTarefas.appendChild(novaTarefa)
    } 
}

function removerTarefa (i){
    let mensagemRemover = "Tarefa removida com sucesso!"
    tarefas.splice(i, 1)
    mensagem.textContent = mensagemRemover
    renderizarTarefas()
}

function editarTarefa(i){
    let tarefaEditada = prompt("Edite a tarefa")
    if (tarefaEditada.trim() !== ""){
        let mensagemEditar = "Tarefa editada com sucesso!"
        tarefas[i] = tarefaEditada
        mensagem.textContent = mensagemEditar
        renderizarTarefas()
    }

}

function limparLista(){
    let mensagemLimpar = "Lista limpa com sucesso!"
    tarefas.length = 0
    mensagem.textContent = mensagemLimpar
    renderizarTarefas()
}

