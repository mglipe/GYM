#APP

## RFs (Requisitos funcionais) - funcionalidades em si

- [x] Deve ser possível cadastrar-se;
- [x] Deve ser possível autenticar-se;
- [x] Deve ser possível obter o perfil de um usuário logado;
- [x] Deve ser possível obter um número de check-in realizados pelo usuário logado;
- [x] Deve ser possível o usuário obter seu hitórico de check-in;
- [x] Deve ser possível o usuário buscar academias próximas (até 10km);
- [x] Deve ser possível o usuário buscar academias pelo nome;
- [x] Dever ser possível o usuário fazer um check-in em uma academia;
- [x] Deve ser possível validar o check-in de um usuário;
- [x] Deve ser possível cadastrar uma academia;

## RNs (Regras de nogócios) - condicionais voltado ao requisito funcional

- [x] O usuário não deve poder cadastrar-se com um e-mail duplicado;
- [x] O usuário não pode fazer dois check-in no mesmo dia;
- [x] O usuário não pode fazer check-in se não estiver perto (100m) da academia;
- [x] O check-in só pode ser validado até 20 min após criado;
- [ ] O check-in só pode ser validado por managers;
- [ ] A academia só pode ser cadastrada por managers;

## RNFs (Requisitos não funcionais) - parte técnica dos requisitos

- [x] A sennha do usuário precisa estar criptografada;
- [x] Os dados da aplicação precisam estar persistidos em um banco PostgresSQL;
- [ ] Todas as listas de dados precisam estar paginadas com 20 itens por página;
- [ ] O usuário deve ser identificado por um JWT (JSON Web Token);

## SOLID

- D - Dependency Inversion Principle - o arquivo que precisar do meu (services/use case) é esse arquivo que deve enviar as dependências

THE LAST VIDEO - 20:22
