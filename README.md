# GameVault — catálogo de jogos

Aplicativo React Native com Expo e TypeScript que consome a API RAWG. Exibe jogos em cards paginados, abre uma tela completa de detalhes e permite favoritar jogos com persistência local em SQLite.

## Funcionalidades

- Catálogo paginado via `GET /games` da RAWG;
- cards com imagem, nota, gênero e lançamento;
- detalhes via `GET /games/{id}`;
- nota RAWG e Metacritic, plataformas, estúdio, publicadora e descrição;
- favoritos persistidos em SQLite no Android/iOS;
- tela “Meus favoritos” para consultar os dados salvos;
- estados de carregamento, erro, lista vazia e atualização por gesto;
- fallback em `localStorage` apenas para a demonstração web.

## Como executar

Requisitos: Node.js 20.19.4 ou superior e o app Expo Go no celular (ou um emulador Android).

```bash
npm install
npm start
```

Depois, leia o QR Code com o Expo Go ou pressione `a` para abrir no Android. Para executar no navegador:

```bash
npm run web
```

A chave da RAWG deve estar no arquivo `.env`:

```env
EXPO_PUBLIC_RAWG_API_KEY=sua_chave_rawg_aqui
```

## Estrutura

O código principal está em `src/`, separado em telas, componentes, navegação, serviços, hooks, contextos, tipos, utilitários, constantes, assets e store. A implementação móvel do banco está em `src/services/database.native.ts`.
