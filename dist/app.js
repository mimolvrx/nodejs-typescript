"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Função responsável por simular o cadastro d um usuaário
// parametro
function cadastrarUsuario(usuario) {
    console.log("Usuário cadastrado com sucesso");
    console.log(usuario);
}
// Objeto tratado seguindo a estrutura da Interface Usuario
const novoUsuario = {
    nome: "Fernanda",
    email: "fer@gmail.com",
    idade: 27,
    ativo: true
};
cadastrarUsuario(novoUsuario);
