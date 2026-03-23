import {API} from "./utils.js"
import {criarLinha} from "./utils.js"
const listaClientes = document.getElementById("ListaClientes");



// carregar clientes
fetch(API)
.then(resposta => resposta.json())
.then(listaDeClientes => {
  listaDeClientes.forEach(cliente => {  
        criarLinha(cliente, listaClientes, deletarCliente);

    }); 
  

});

// adicionar cliente
document.getElementById("add").addEventListener("click", () => {
    document.getElementById("Cliente").value = "";
    const descricaoCliente = document.getElementById("Cliente").value;

    fetch(API, {
        method: "POST",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify({descricao: descricaoCliente})
    })
    .then(resposta => resposta.json())
    .then(cliente => {

        criarLinha(cliente, listaClientes, deletarCliente);


    });

});


// deletar cliente
function deletarCliente(id, botao){
    
    fetch(`${API}/${id}`,{
        method:"DELETE"
    })
    .then(() => {

      
        li.remove();

    });
    

}
