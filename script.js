 function adicionarTarefa() {
    let mensagem = "Tarefa adicionada com sucesso!";
    
    //REALIZANDO O INPUT DAS TAREFAS
    let inputTarefas = document.getElementById("inputTarefas")
    //VERIFICA SE O INPUT ESTÁ VAZIO OU SOMENTE COM ESPAÇOS, SE NÃO ESTIVER ELE ENTRA NO IF
    let tarefas = inputTarefas.value.trim()

    if (tarefas !== ""){
        document.getElementById("mensagem").textContent = mensagem;
    
        //ADICIONANDO AS TAREFAS NA LISTA CRIANDO O LI
        let listaTarefas = document.getElementById("listaTarefas")
        let novaTarefa = document.createElement("li")
    
        //ADICIOANDO O VALOR DO INPUT NO LI
        novaTarefa.textContent = tarefas
    
        //CRIANDO OS LI
        listaTarefas.appendChild(novaTarefa)

        //LIMPANDO O INPUT APOS ADICIONAR NA LISTA
        inputTarefas.value = ""
    } else {
        alert("Por favor, preencha o campos antes de continuar")
        inputTarefas.value = ""
    }

}

