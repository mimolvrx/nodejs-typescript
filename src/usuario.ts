// Interface define um  "molde" para objeto usuario.
// Ela apenas vai existir durante o desenvolvimento, epois da compilação

export interface Usuario {
    nome: string;
    email: string;
    idade: number;
    ativo: boolean;
}