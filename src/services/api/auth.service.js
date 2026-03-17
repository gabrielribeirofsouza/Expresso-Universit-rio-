// src/services/api/auth.service.js

import { usersMock } from './auth.mock'

export function login({ cpf, password }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = usersMock.find(
        (u) => u.cpf === cpf && u.password === password
      ) // busca se existe um usuário cadastrado com as credenciais enviadas

      if (!user) {
        reject({
          status: 401,
          message: 'Credenciais inválidas'
        })
        return
      } // valida se existe um usuário foi encontrado o usuário 
      resolve({
        status: 200,
        data: {
          id: user.id,
          name: user.name,
          role: user.role,
          token: 'fake-jwt-token',
          instituicao: user.instituicao,
          turno: user.turno,
          nomeCurso: user.nomeCurso,
          cidadeDestino: user.cidadeDestino,
          matricula: user.matricula,
          validade: user.validade,
          statusUser: user.statusUser ? 'Ativo' : 'Inativo'
        }
      })
    }, 1000)
  })
}