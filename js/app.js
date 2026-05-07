import { Cliente } from "./classes.js";

import {
  validarCampos,
  totalClientes,
  encontrarCliente
} from "./utils.js";

const form = document.getElementById("form");
const lista = document.getElementById("listaClientes");

const API =
  "https://jsonplaceholder.typicode.com/users";

let clientes = [];

// LISTAR CLIENTES
function listarClientes() {

  fetch(API)
    .then(res => res.json())
    .then(dados => {

      clientes = dados
        .slice(0, 5)
        .map(cliente => new Cliente(
          cliente.id,
          cliente.name,
          cliente.email
        ));

      atualizarTela();
    });
}

// MOSTRAR CLIENTES
function atualizarTela() {

  lista.innerHTML = "";

  clientes.map(cliente => {

    const li =
      document.createElement("li");

    li.innerHTML = `
      ${cliente.name} - ${cliente.email}
      <button data-id="${cliente.id}">
        Excluir
      </button>
    `;

    lista.appendChild(li);
  });

  adicionarEventos();
}

// EVENTOS DOS BOTÕES
function adicionarEventos() {

  const botoes =
    document.querySelectorAll(
      "button[data-id]"
    );

  botoes.forEach(botao => {

    botao.addEventListener(
      "click",
      () => {

        const id =
          Number(botao.dataset.id);

        excluirCliente(id);
      }
    );
  });
}

// CADASTRAR CLIENTE
form.addEventListener(
  "submit",
  (e) => {

    e.preventDefault();

    const nome =
      document.getElementById("nome").value;

    const email =
      document.getElementById("email").value;

    if (!validarCampos(nome, email)) {

      alert("Preencha os campos!");

      return;
    }

    fetch(API, {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json"
      },

      body: JSON.stringify({
        name: nome,
        email: email
      })
    })
      .then(res => res.json())

      .then(cliente => {

        clientes.push(
          new Cliente(
            cliente.id,
            cliente.name,
            cliente.email
          )
        );

        atualizarTela();

        form.reset();
      });
  }
);

// EXCLUIR CLIENTE
function excluirCliente(id) {

  fetch(`${API}/${id}`, {
    method: "DELETE"
  })

    .then(() => {

      const cliente =
        encontrarCliente(
          clientes,
          id
        );

      clientes = clientes.filter(
        c => c.id !== cliente.id
      );

      atualizarTela();

      alert("Cliente removido!");
    });
}

listarClientes();