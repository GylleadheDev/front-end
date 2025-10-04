import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Conteúdo do .htaccess para Apache/LiteSpeed
const htaccessContent = `<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

# Configurações adicionais para LiteSpeed (Hostinger)
# LiteSpeed é 100% compatível com diretivas Apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>`;

// Conteúdo do _redirects para Netlify
const redirectsContent = `/*    /index.html   200`;

// Conteúdo para nginx.conf (como exemplo)
const nginxConfigContent = `# Configuração Nginx para SPA
# Adicione este bloco no seu arquivo nginx.conf

server {
    listen 80;
    server_name seu-dominio.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache para assets estáticos
    location ~* \\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}`;

try {
  const distPath = path.join(__dirname, '..', 'dist');
  
  // Verificar se a pasta dist existe
  if (!fs.existsSync(distPath)) {
    console.error('❌ Pasta dist não encontrada. Execute "npm run build" primeiro.');
    process.exit(1);
  }

  // Criar .htaccess para Apache/LiteSpeed
  fs.writeFileSync(path.join(distPath, '.htaccess'), htaccessContent);
  console.log('✅ Arquivo .htaccess criado para Apache/LiteSpeed (Hostinger compatible)');

  // Criar _redirects para Netlify
  fs.writeFileSync(path.join(distPath, '_redirects'), redirectsContent);
  console.log('✅ Arquivo _redirects criado para Netlify');

  // Criar nginx.conf.example como referência
  fs.writeFileSync(path.join(distPath, 'nginx.conf.example'), nginxConfigContent);
  console.log('✅ Arquivo nginx.conf.example criado como referência');

  // Criar um README com instruções
  const readmeContent = `# Deploy Instructions

Este projeto foi buildado com as configurações necessárias para funcionar como SPA (Single Page Application).

## Arquivos incluídos:

### Para Apache/LiteSpeed:
- \`.htaccess\` - Configuração automática para Apache e LiteSpeed
- **Hostinger**: 100% compatível! LiteSpeed suporta todas as diretivas Apache
- **Outros Apache**: Funciona em qualquer servidor Apache

### Para Netlify:
- \`_redirects\` - Configuração automática para Netlify

### Para Vercel:
- Usar o arquivo \`vercel.json\` na raiz do projeto

### Para Nginx:
- Ver exemplo em \`nginx.conf.example\`

## Como usar:

1. **Apache/LiteSpeed (Hostinger, etc.)**: Faça upload de toda a pasta dist (o .htaccess já está incluído)
2. **Netlify**: Faça deploy da pasta dist (o _redirects já está incluído)
3. **Vercel**: Conecte seu repositório (o vercel.json será usado automaticamente)
4. **Nginx**: Configure seu servidor seguindo o exemplo em nginx.conf.example

## ⭐ Destaque para Hostinger:
A Hostinger utiliza LiteSpeed que é 100% compatível com Apache .htaccess.
O arquivo criado funcionará perfeitamente sem modificações!

## Problema resolvido:
✅ Erro 404 ao recarregar páginas
✅ Acesso direto às rotas funcionando
✅ Roteamento SPA funcionando corretamente
✅ Cache otimizado para assets estáticos
`;

  fs.writeFileSync(path.join(distPath, 'DEPLOY-README.md'), readmeContent);
  console.log('✅ README de deploy criado');

  console.log('\n🎉 Configuração de SPA concluída com sucesso!');
  console.log('📁 Arquivos criados na pasta dist:');
  console.log('   - .htaccess (Apache/LiteSpeed - Hostinger ready!)');
  console.log('   - _redirects (Netlify)');
  console.log('   - nginx.conf.example (Nginx)');
  console.log('   - DEPLOY-README.md (Instruções)');
  console.log('\n🚀 Hostinger (LiteSpeed): Funcionará perfeitamente!');
  console.log('🚀 Agora você pode fazer deploy sem problemas de 404!');

} catch (error) {
  console.error('❌ Erro ao criar arquivos de configuração:', error);
  process.exit(1);
}