// Entrada (você pode substituir esse valor por outro email)
let email = "milena.2021107887@gmail.com";

// Dividir o email na parte antes e depois do '@'
let partes = email.split("@");

// Extrair nome de usuário e domínio
let nomeUsuario = partes[0];
let dominio = partes[1];

// Exibir o resultado
console.log("nome de usuário:", nomeUsuario);
console.log("domínio:", dominio);
