# Cifras no palco

App de cifras para o culto: abas por música, tom, só letra para cantores, rolagem automática e GPS do líder. Instala no celular, funciona sem internet depois de aberto uma vez e cada músico entra com a própria conta.

As cifras **não ficam neste repositório**. Elas ficam no Firebase, protegidas pelas regras em `database.rules.json`.

## Colocar no ar

1. **Firebase** (console.firebase.google.com): crie um projeto. O plano gratuito basta.
2. **Authentication > Método de login**: ative Google e E-mail/senha.
3. **Realtime Database**: crie o banco no modo bloqueado. Na aba Regras, cole `database.rules.json` e publique.
4. **Configurações do projeto > Seus apps > Web**: registre o app e copie os valores para `docs/firebase-config.js`. Confira se `databaseURL` está preenchido.
5. **Authentication > Configurações > Domínios autorizados**: adicione `SEU-USUARIO.github.io`.
6. **GitHub > Settings > Pages**: publique a partir da branch `main`, pasta `/docs`.
7. Abra o endereço **antes de mandar para qualquer pessoa**, entre e toque em "Sou o responsável". Só a primeira conta consegue.
8. Em **Conta > Importar cópia**, escolha o arquivo `cifras-dados.json`.

## Ao mudar arquivos do app

Troque `VERSAO` em `docs/sw.js`; sem isso, quem já instalou continua com a versão antiga.

## Testes

```bash
cd ferramentas && npm install
```

```bash
cd .. && ferramentas/node_modules/.bin/firebase emulators:start --only auth,database --project demo-cifras
```

Em outro terminal, com Playwright instalado e um `cifras-dados.json` na raiz:

```bash
node ferramentas/teste.cjs
```

## Telão do palco

Em um PC, abra **Conta > Abrir modo telão** (ou **Modo telão**, na tela inicial do músico). Ele mostra só a parte atual em letra grande e segue quem conduz a banda. As setas do teclado passam as partes se ninguém estiver conduzindo.

## Pôr música na lista durante o culto

O **+** no fim das abas procura no repertório por nome, artista ou letra e põe a música no fim da lista, sem parar a condução. Funciona para o responsável e para os líderes daquela lista. Os líderes só acrescentam, e isso depende das regras atuais de `database.rules.json` publicadas no Firebase. Depois de publicar, o responsável precisa abrir o app uma vez.

Em **Cifras > Colar**, dá para cadastrar várias cifras em sequência: o app separa título e tom, tira tablaturas e arruma as divisões.
