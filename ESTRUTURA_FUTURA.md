# Guia de Estrutura de Diretórios Futura

## Estrutura Recomendada (Evolução Futura)

```
Ofer portal automatico/
│
├── src/                              # Código-fonte
│   ├── assets/                       # Recursos (imagens, fontes)
│   │   ├── icons/
│   │   ├── images/
│   │   └── fonts/
│   │
│   ├── css/                          # Estilos
│   │   ├── style.css                 # Estilos principais
│   │   ├── variables.css             # Variáveis CSS
│   │   └── responsive.css            # Media queries
│   │
│   ├── js/                           # JavaScript
│   │   ├── main.js                   # Script principal
│   │   ├── modules/                  # Módulos independentes
│   │   │   ├── navigation.js
│   │   │   ├── charts.js
│   │   │   └── notifications.js
│   │   ├── api/                      # Cliente API
│   │   │   └── client.js
│   │   └── utils/                    # Funções auxiliares
│   │       ├── helpers.js
│   │       └── formatters.js
│   │
│   ├── api/                          # API Backend
│   │   ├── routes/
│   │   │   ├── faturamento.js
│   │   │   ├── estoque.js
│   │   │   ├── cashback.js
│   │   │   └── segmentos.js
│   │   ├── controllers/
│   │   ├── models/
│   │   └── middleware/
│   │
│   ├── data/                         # Dados simulados / fixtures
│   │   └── mock-data.js
│   │
│   └── templates/                    # Templates HTML
│       └── components/               # Componentes reutilizáveis
│
├── tests/                            # Testes
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── docs/                             # Documentação
│   ├── API.md
│   ├── DEVELOPMENT.md
│   └── ARCHITECTURE.md
│
├── public/                           # Arquivos públicos
│   └── index.html
│
├── config/                           # Configurações
│   ├── webpack.config.js
│   ├── jest.config.js
│   └── eslint.config.js
│
├── .github/                          # GitHub específico
│   ├── workflows/                    # CI/CD
│   └── ISSUE_TEMPLATE/
│
├── docker/                           # Docker (futuro)
│   ├── Dockerfile
│   └── docker-compose.yml
│
├── server.js                         # Entrada principal do servidor
├── package.json
├── README.md
├── .env.example
├── .gitignore
└── .eslintrc.json
```

## Próximos Passos para Expansão

### 1. **Separar Módulos JavaScript**
```
js/modules/
├── faturamento.js
├── estoque.js
├── cashback.js
└── segmentos.js
```

### 2. **Criar Sistema de Componentes**
```
templates/components/
├── metric-card.html
├── data-table.html
├── chart-container.html
└── sidebar-menu.html
```

### 3. **Implementar Build Process**
- Webpack ou Vite para bundling
- Minificação de CSS/JS
- Otimização de imagens

### 4. **Adicionar Testes**
```bash
npm install --save-dev jest @testing-library/dom
npm test
```

### 5. **Setup CI/CD**
- GitHub Actions
- Testes automáticos
- Deploy automático

### 6. **Containerização com Docker**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
EXPOSE 3000
CMD ["npm", "start"]
```

### 7. **Banco de Dados**
- PostgreSQL ou MongoDB
- ORM (Prisma ou Sequelize)
- Migrations

### 8. **Autenticação**
- JWT
- OAuth2
- Permissões e roles

## Padrões de Código Recomendados

### JavaScript
```javascript
// Usar features modernas
const getData = async () => {
    try {
        const response = await fetch('/api/data');
        return await response.json();
    } catch (error) {
        console.error('Erro ao buscar dados:', error);
        throw error;
    }
};

// Documentação JSDoc
/**
 * Formata valor para moeda brasileira
 * @param {number} value - Valor a formatar
 * @returns {string} Valor formatado
 */
const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
};
```

### CSS
```css
/* Usar layout moderno */
.container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: var(--spacing-unit);
}

/* Variáveis CSS para temas */
:root {
    --color-primary: #1ED760;
    --color-bg: #0B0F14;
    --spacing-unit: 1rem;
}
```

## Ferramentas Recomendadas

### Desenvolvimento
- **Prettier** - Formatação de código
- **ESLint** - Linting JavaScript
- **StyleLint** - Linting CSS
- **Husky** - Git hooks

### Testes
- **Jest** - Testes unitários
- **Puppeteer** - E2E testing
- **Lighthouse** - Performance

### Build
- **Webpack** ou **Vite** - Bundling
- **Babel** - Transpilação
- **PostCSS** - Processamento CSS

### Deploy
- **Vercel** - Frontend
- **Heroku** ou **Railway** - Backend
- **GitHub Pages** - Conteúdo estático

## Versionamento Semântico

```
v1.0.0
 ^ ^
 | └─ Patch (bug fixes)
 └─── Minor (new features)

v2.0.0
 ^
 └─ Major (breaking changes)
```

## Checklist para Produção

- [ ] Testes automatizados passando
- [ ] Código minificado e otimizado
- [ ] HTTPS habilitado
- [ ] Cache headers configurados
- [ ] SEO otimizado
- [ ] Acessibilidade (WCAG 2.1)
- [ ] Performance (Lighthouse > 90)
- [ ] Security headers configurados
- [ ] Rate limiting implementado
- [ ] Logging e monitoring
- [ ] Backup automático
- [ ] Documentação completa

---

Este documento serve como referência para a evolução do projeto Gestor.
