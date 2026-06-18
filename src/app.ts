// Aqui estamos importando a interface Usuario presente no arquivo usuario.ts
import {Usuario} from "./usuario";

// Função responsável por simular o cadastro d um usuaário
// parametro
function cadastrarUsuario(usuario:Usuario): void {
    console.log("Usuário cadastrado com sucesso");
    console.log(usuario);
}

// Objeto tratado seguindo a estrutura da Interface Usuario
const novoUsuario: Usuario = {
    nome: "Fernanda",
    email: "fer@gmail.com",
    idade: 27,
    ativo: true
};

cadastrarUsuario(novoUsuario);