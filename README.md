# Ink Agenda Pro - Sistema de Agendamento de Tatuagens

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen)](https://ilidio1910.github.io/ink-agenda-pro)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> Sistema completo de agendamento para estúdios de tatuagem com integração nativa ao Google Calendar

## 📋 Sobre o Projeto

O **Ink Agenda Pro** é uma aplicação web moderna desenvolvida para facilitar o gerenciamento de agendamentos em estúdios de tatuagem. Com interface intuitiva e integração direta com o Google Calendar, permite que clientes agendem sessões e profissionais gerenciem seus horários de forma eficiente.

### ✨ Características Principais

- 🎨 **Interface Moderna**: Design dark theme profissional
- 📱 **Responsivo**: Funciona perfeitamente em desktop e mobile
- 🔄 **Integração Google Calendar**: Sincronização bidirecional de agendamentos
- 👥 **Galeria de Artistas**: Perfis detalhados dos tatuadores
- 🖼️ **Portfólio Interativo**: Galeria de trabalhos realizados
- 📞 **Contato Integrado**: Formulário direto para consultas
- ⚡ **Performance Otimizada**: Carregamento rápido e experiência fluida

## 🚀 Funcionalidades

### Para Clientes
- 📅 **Agendamento Online**: Interface intuitiva para marcar sessões
- 👨‍🎨 **Escolha do Artista**: Visualizar perfis e portfólios dos tatuadores
- 💬 **Contato Direto**: Formulário para consultas e dúvidas
- 📱 **Acesso Mobile**: Agendamento completo via smartphone

### Para Profissionais
- 📊 **Gerenciamento de Agenda**: Visualização completa dos agendamentos
- 🔄 **Sincronização Google Calendar**: Integração automática com calendários pessoais
- 📈 **Controle de Horários**: Bloqueio de horários indisponíveis
- 📧 **Notificações**: Alertas automáticos de novos agendamentos

### Recursos Técnicos
- ✅ **Backup Automático**: Todos os dados salvos no Google Calendar
- 🔒 **Segurança**: Autenticação OAuth 2.0 do Google
- 🌐 **Multiplataforma**: Funciona em qualquer navegador moderno
- ⚙️ **Configuração Simples**: Setup rápido e fácil

## 🎯 Demonstração

### 📱 Interface do Aplicativo

Acesse a versão live: **[https://ilidio1910.github.io/ink-agenda-pro](https://ilidio1910.github.io/ink-agenda-pro)**

### Screenshots

> *Adicione screenshots da sua aplicação aqui*

**Página Inicial**
- Design clean com navegação intuitiva
- Seções organizadas: Início, Agendamento, Artistas, Portfólio, Contato

**Sistema de Agendamento**
- Formulário completo com validação
- Seleção de data/hora interativa
- Integração direta com Google Calendar

**Galeria de Artistas**
- Perfis detalhados dos profissionais
- Portfólio individual de cada artista
- Informações de contato e especialidades

## � Instalação e Execução

### Pré-requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conta Google (para integração com Calendar)
- Servidor web local (para desenvolvimento)

### ⚡ Execução Rápida

#### Opção 1: GitHub Pages (Recomendado para Testes)
A aplicação já está hospedada e funcionando em:
**https://ilidio1910.github.io/ink-agenda-pro**

#### Opção 2: Desenvolvimento Local

```bash
# 1. Clone o repositório
git clone https://github.com/ilidio1910/ink-agenda-pro.git
cd ink-agenda-pro

# 2. Execute um servidor local
python -m http.server 8000

# 3. Abra no navegador
# http://localhost:8000
```

#### Servidores Alternativos

```bash
# Node.js (instale http-server globalmente)
npm install -g http-server
http-server -p 8000

# PHP (se disponível)
php -S localhost:8000

# Ou use qualquer servidor web apontando para a pasta do projeto
```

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

## 🆘 Suporte e Troubleshooting

### Problemas Comuns

**❌ "Google Calendar não sincroniza"**
- Verifique se as credenciais estão corretas em `js/config.js`
- Confirme se a Google Calendar API está ativada
- Certifique-se que `localhost:8000` está nos domínios autorizados

**❌ "Página não carrega"**
- Execute um servidor local (não abra o HTML diretamente)
- Verifique se a porta 8000 não está sendo usada
- Use `diagnostico.html` para testar a conectividade

**❌ "Imagens não aparecem"**
- Verifique se os arquivos estão nas pastas corretas
- Use caminhos relativos corretos

### 📞 Contato

Para suporte técnico ou sugestões:
- Abra uma [Issue](https://github.com/ilidio1910/ink-agenda-pro/issues) no GitHub
- Email: ilidio1910@example.com

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Diretrizes
- Mantenha o código limpo e bem comentado
- Teste todas as funcionalidades antes de submeter
- Siga os padrões de código existentes
- Atualize a documentação quando necessário

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

**Desenvolvido com ❤️ para a comunidade de tatuadores**

⭐ Se este projeto te ajudou, considere dar uma estrela no [GitHub](https://github.com/ilidio1910/ink-agenda-pro)! ⭐