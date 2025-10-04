# 🚀 Deploy Guide - KSG Empilhadeiras

## Problema Resolvido ✅

**Erro 404 ao recarregar páginas em produção** - Este problema é comum em SPAs (Single Page Applications) e foi completamente resolvido.

## Como Fazer Deploy

### 1. Build do Projeto
```bash
npm run build
```

Este comando agora:
- ✅ Faz o build do projeto
- ✅ Cria automaticamente arquivos de configuração para diferentes servidores
- ✅ Gera instruções específicas para cada tipo de hospedagem

### 2. Deploy por Tipo de Servidor

#### 🌐 **Apache / LiteSpeed (Hostinger, GoDaddy, etc.)**
- Faça upload da pasta `dist` completa
- O arquivo `.htaccess` já está incluído ✅
- **LiteSpeed (Hostinger)**: 100% compatível com diretivas Apache ✅
- **Funciona automaticamente!**

#### 🚀 **Netlify**
- Arraste a pasta `dist` para o Netlify
- O arquivo `_redirects` já está incluído ✅
- **Funciona automaticamente!**

#### ⚡ **Vercel**
- Conecte seu repositório no Vercel
- O arquivo `vercel.json` será usado automaticamente ✅
- **Funciona automaticamente!**

#### 🐧 **Nginx (VPS/Cloud)**
- Configure seu servidor seguindo o exemplo em `dist/nginx.conf.example`
- Copie a configuração para seu arquivo nginx.conf
- Reinicie o Nginx

## Arquivos Criados Automaticamente

Após `npm run build`, estes arquivos serão criados na pasta `dist`:

```
dist/
├── index.html
├── assets/
├── .htaccess              # Para Apache
├── _redirects             # Para Netlify  
├── nginx.conf.example     # Exemplo para Nginx
└── DEPLOY-README.md       # Instruções detalhadas
```

## Scripts Disponíveis

- `npm run dev` - Desenvolvimento
- `npm run build` - Build completo com configurações de deploy
- `npm run build:simple` - Build sem configurações extras
- `npm run preview` - Preview local do build
- `npm run deploy:check` - Verificar se build está pronto para deploy

## Tecnologias Configuradas

- ✅ **Vite** - Configurado para SPA
- ✅ **React Router** - Roteamento no cliente
- ✅ **Apache / LiteSpeed** - .htaccess incluído (Hostinger ready!)
- ✅ **Netlify** - _redirects incluído
- ✅ **Vercel** - vercel.json configurado
- ✅ **Nginx** - Exemplo de configuração

## Como Funciona

### Antes (❌ Problema)
1. Usuário acessa `seusite.com/clientes` diretamente
2. Servidor procura arquivo `/clientes/index.html`
3. Arquivo não existe → **404 Error**

### Depois (✅ Solucionado)
1. Usuário acessa `seusite.com/clientes` diretamente
2. Servidor redireciona para `/index.html`
3. React Router assume controle → **Página carrega corretamente**

## Testando Localmente

Para testar se está funcionando:

```bash
npm run build
npm run preview
```

Depois:
1. Navegue para diferentes páginas
2. Recarregue a página (F5)
3. Teste URLs diretas
4. **Tudo deve funcionar sem 404!**

## Suporte

Se ainda tiver problemas:

1. **Apache**: Verifique se mod_rewrite está habilitado
2. **Nginx**: Confirme se a configuração foi aplicada corretamente
3. **Netlify/Vercel**: Verifique os logs de deploy

---

**✨ Agora seu projeto funcionará perfeitamente em produção!**