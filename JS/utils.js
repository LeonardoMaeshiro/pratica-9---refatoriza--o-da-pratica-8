export const API = "https://crudcrud.com/api/910a886c4b4e4b19b8c270d8121a63c4/clientes";
export function criarLinha(cliente, listaClientes,deletarCliente){

    const li = document.createElement("li");

    const texto = document.createTextNode(cliente.descricao);

    const botao = document.createElement("button");
    botao.textContent = "X";

    botao.addEventListener("click", () => {
        deletarCliente(cliente._id, li);
    });

    li.appendChild(texto);
    li.appendChild(botao);

    listaClientes.appendChild(li);
}