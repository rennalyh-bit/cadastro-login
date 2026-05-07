export function validarCampos(nome, email) {
  return nome.trim() !== "" &&
         email.trim() !== "";
}

export function totalClientes(clientes) {
  return clientes.reduce(
    (total) => total + 1,
    0
  );
}

export function encontrarCliente(clientes, id) {
  return clientes.find(
    cliente => cliente.id === id
  );
}