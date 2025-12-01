# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Configuração de variáveis de ambiente (frontend)

Este projeto usa Vite no frontend, portanto as variáveis de ambiente do cliente precisam ser prefixadas por `VITE_` e acessadas com `import.meta.env`.

Exemplo:

1. Crie um arquivo `.env` na raiz do projeto com:

```
VITE_API_URL=http://localhost:5000
```

2. No código, acesse com:

```js
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
```

3. Reinicie o servidor de desenvolvimento (`npm run dev`) após alterar o `.env`.

O backend continua usando `process.env` (Node) normalmente.
Observação: Você pode copiar `.env.example` para `.env` ou `.env.local` para seu ambiente local.
Também existe `.env.local.example` com sugestões.

Comportamento: o modal de Lead (criar/editar) agora emite um `onSuccess` callback com os dados retornados da API; as páginas que abrem o modal podem passar `onRefresh` para atualizar seus dados automaticamente.
