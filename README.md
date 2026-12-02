# Portal CIPA DATAPREV

Portal estático servido por Node.js, com CMS para integrantes, programação da SIPAT, notícias e eventos. O conteúdo e as contas são armazenados em SQLite.

## Requisitos

- Node.js 18 ou superior
- npm
- Diretório persistente e gravável pelo processo do portal
- HTTPS em produção

## Executar localmente

Na pasta do projeto, instale a dependência e cadastre a primeira conta:

```powershell
npm install
npm run user:add -- cipa.editor
```

Se sua versão do npm bloquear scripts de dependências durante a instalação, autorize e compile a dependência SQLite:

```powershell
npm install-scripts approve better-sqlite3
npm rebuild better-sqlite3
```

O comando solicita a senha sem exibi-la no terminal e exige no mínimo 12 caracteres. Repita-o para cadastrar cada membro autorizado.

Configure o diretório de dados e inicie o portal:

```powershell
$env:CIPA_DATA_DIR = "C:\dados\portal-cipa"
npm start
```

Abra `http://localhost:3000`. O CMS está no link **Gerenciar conteúdo**, no rodapé. Caso `CIPA_DATA_DIR` não seja definido, o banco é criado em `data\portal-cipa.sqlite`.

## Publicação

Execute o Node.js como serviço, atrás de um proxy HTTPS, e mantenha `CIPA_DATA_DIR` apontando para um volume persistente fora da pasta substituída em cada publicação. Defina `NODE_ENV=production` para ativar o atributo `Secure` do cookie de sessão. O proxy deve preservar o cabeçalho `Host`.

O serviço atende o portal e a API na mesma origem, evitando configuração de CORS. A sessão administrativa é encerrada após oito horas ou quando o processo reinicia. Esta implementação SQLite deve rodar em uma única instância Node; múltiplas instâncias exigem sessões compartilhadas e uma estratégia de banco adequada.

O arquivo `data\content.json` contém o conteúdo inicial usado apenas para criar o banco. Depois da primeira inicialização, o SQLite é a fonte dos dados publicados. Faça cópias de segurança do banco de dados de forma consistente antes de atualizações e mantenha a pasta de dados fora do diretório público.

## Segurança e contas

- Não há usuário ou senha padrão. Cadastre usuários previamente com `npm run user:add -- <usuario>`.
- As senhas são armazenadas como hashes scrypt; não são incluídas no código-fonte.
- O CMS exige autenticação para alterações, valida os dados no servidor e usa cookie `HttpOnly`, `SameSite=Strict`, limitação de tentativas de login, verificação de origem e detecção de edições concorrentes.
- A autenticação local não substitui controles corporativos de rede. Restrinja o acesso ao CMS ao público autorizado e publique o portal apenas sob HTTPS.

## Seções do portal

A seção **Documentos** foi removida do menu e do conteúdo do portal. A gestão dinâmica de integrantes, SIPAT, notícias e eventos é feita pelo CMS autenticado.
