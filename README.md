# Ink Agenda Pro - Sistema de Agendamento de Tatuagens

## 🚀 Funcionalidades

- ✅ Sistema de agendamento online
- ✅ Galeria de profissionais com fotos
- ✅ Portfólio interativo
- ✅ Formulário de contato
- ✅ **Integração com Google Calendar**
- ✅ Visualização de agendamentos

## 📅 Integração com Google Calendar

### Como Configurar

#### 1. Criar Projeto no Google Cloud Console

1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Ative a **Google Calendar API**:
   - Vá para "APIs e Serviços" > "Biblioteca"
   - Procure por "Google Calendar API"
   - Clique em "Ativar"

#### 2. Criar Credenciais

1. Vá para "APIs e Serviços" > "Credenciais"
2. Clique em "Criar credenciais" > "ID do cliente OAuth"
3. Configure a tela de consentimento OAuth:
   - Tipo de usuário: Externo
   - Nome do app: Ink Agenda Pro
   - Email do suporte
   - Domínios autorizados (adicione seu domínio)
4. Crie o ID do cliente OAuth:
   - Tipo: Aplicativo da Web
   - URIs de redirecionamento autorizados:
     - Para desenvolvimento: `http://localhost:8000`
     - Para produção: `https://seudominio.com`

#### 3. Criar Chave de API

1. Em "Credenciais", clique em "Criar credenciais" > "Chave de API"
2. Restrinja a chave para a Google Calendar API (opcional, mas recomendado)

#### 4. Configurar o Projeto

1. Abra o arquivo `js/config.js`
2. Substitua os valores:
   ```javascript
   const GOOGLE_CONFIG = {
       CLIENT_ID: 'SEU_CLIENT_ID_AQUI',
       API_KEY: 'SUA_API_KEY_AQUI'
   };
   ```

#### 5. Executar o Projeto

Para desenvolvimento local:
```bash
# Navegue até a pasta do projeto
cd app-agenda

# Execute um servidor local (porta 8000)
python -m http.server 8000
# ou
npx http-server -p 8000
```

Abra `http://localhost:8000` no navegador.

#### 6. Usar a Integração

1. Clique em "Calendário" no menu
2. Clique em "Conectar Google Calendar"
3. Autorize o acesso à sua conta Google
4. Agora você pode:
   - Criar agendamentos que aparecem no Google Calendar
   - Visualizar agendamentos existentes
   - Editar/excluir agendamentos

## 📁 Estrutura do Projeto

```
app-agenda/
├── index.html          # Página principal
├── css/
│   └── style.css       # Estilos
├── js/
│   ├── config.js       # Configurações do Google API
│   └── script.js       # Lógica da aplicação
└── assets/
    └── img/
        ├── artists/    # Fotos dos profissionais
        └── portfolio/  # Imagens do portfólio
```

## 🎨 Personalização

### Adicionar Novos Profissionais

1. Adicione a foto em `assets/img/artists/nome-profissional.jpg`
2. Atualize o HTML na seção `#artists`
3. Adicione ao `portfolioData` no `script.js`

### Modificar Estilos

Edite `css/style.css` para personalizar cores, fontes e layout.

## 🔧 Desenvolvimento

### Tecnologias Usadas

- HTML5
- CSS3 (Variáveis CSS)
- JavaScript (ES6+)
- Google Calendar API v3

### Servidor de Desenvolvimento

Para desenvolvimento local, use qualquer servidor HTTP:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server -p 8000

# PHP
php -S localhost:8000
```

## 📝 Notas Importantes

- **Segurança**: Nunca commite as credenciais reais do Google no repositório
- **Domínios**: Adicione todos os domínios onde o app será usado aos URIs autorizados
- **HTTPS**: Para produção, use HTTPS (obrigatório pelo Google)
- **Limites da API**: A Google Calendar API tem limites de uso gratuitos

## 🆘 Suporte

Para problemas com a integração do Google Calendar:
1. Verifique se as credenciais estão corretas
2. Confirme se a API está ativada
3. Verifique os domínios autorizados
4. Consulte a [documentação da Google Calendar API](https://developers.google.com/calendar/api)