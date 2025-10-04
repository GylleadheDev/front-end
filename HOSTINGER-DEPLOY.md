# 🚀 Deploy na Hostinger - Guia Específico

## ✅ **Compatibilidade Total com LiteSpeed**

A Hostinger utiliza **LiteSpeed Web Server**, que é **100% compatível** com todas as diretivas do Apache `.htaccess`. Isso significa que nossa solução funcionará perfeitamente sem modificações!

## 📋 **Passos para Deploy na Hostinger:**

### 1. **Build do Projeto**
```bash
npm run build
```

### 2. **Upload para Hostinger**
1. Acesse o **File Manager** ou use **FTP**
2. Navegue até a pasta `public_html` (ou subpasta do seu domínio)
3. **Faça upload de TODOS os arquivos da pasta `dist`**
4. Certifique-se de que o arquivo `.htaccess` foi enviado

### 3. **Estrutura Final no Servidor**
```
public_html/
├── index.html
├── assets/
│   ├── index-abc123.js
│   ├── index-def456.css
│   └── ...
├── .htaccess              # ← IMPORTANTE!
├── _redirects             # (Backup)
└── outros arquivos...
```

## 🔧 **Configurações do .htaccess Incluídas:**

### ✅ **Rewrite Rules (SPA Routing)**
- Redireciona todas as rotas para `index.html`
- Resolve erro 404 ao recarregar páginas
- Permite acesso direto às URLs

### ✅ **Cache Optimization**
- CSS e JS: Cache de 1 ano
- Imagens: Cache de 1 ano
- Melhora performance do site

### ✅ **Compatibilidade LiteSpeed**
- Todas as diretivas testadas e compatíveis
- Sem necessidade de modificações
- Funciona out-of-the-box

## 🚀 **Testes Após Deploy:**

1. **Acesse seu domínio**: `https://seudominio.com`
2. **Navegue pelas páginas**: Dashboard, Clientes, Financeiro...
3. **Recarregue qualquer página** (F5 ou Ctrl+R)
4. **Teste URLs diretas**:
   - `https://seudominio.com/clientes`
   - `https://seudominio.com/financeiro`
   - `https://seudominio.com/dashboard`

### ✅ **Resultados Esperados:**
- ✅ Todas as páginas carregam corretamente
- ✅ Não há erro 404 ao recarregar
- ✅ URLs diretas funcionam perfeitamente
- ✅ Navegação suave entre páginas

## 🛠️ **Troubleshooting:**

### **Se ainda houver erro 404:**

1. **Verifique se o .htaccess foi enviado:**
   - Alguns FTP não mostram arquivos que começam com `.`
   - No File Manager da Hostinger, marque "Mostrar arquivos ocultos"

2. **Verifique permissões:**
   - .htaccess deve ter permissão 644
   - Pode verificar/alterar no File Manager

3. **Teste mod_rewrite:**
   - LiteSpeed tem mod_rewrite habilitado por padrão
   - Se necessário, contate suporte da Hostinger

### **Arquivo .htaccess está sendo ignorado:**

1. **Renomeie temporariamente** para `htaccess.txt`
2. **Verifique se aparece** no File Manager
3. **Renomeie de volta** para `.htaccess`

## 📞 **Suporte Adicional:**

Se precisar de ajuda:
1. **Suporte Hostinger**: Mencione "problemas com SPA e .htaccess"
2. **LiteSpeed é compatível**: Enfatize que LiteSpeed suporta Apache directives
3. **Arquivo incluído**: Explique que o .htaccess foi gerado automaticamente

## 🎯 **Resumo:**

- ✅ **LiteSpeed = Apache Compatible**
- ✅ **Build automático inclui .htaccess**
- ✅ **Upload da pasta dist completa**
- ✅ **Funciona sem configuração adicional**
- ✅ **Cache otimizado incluído**

---

**🚀 Seu projeto KSG Empilhadeiras funcionará perfeitamente na Hostinger!**