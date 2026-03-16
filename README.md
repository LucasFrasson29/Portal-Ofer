# Gestor - Portal Administrativo

## Visão Geral

**Gestor** é um portal administrativo web profissional, moderno e responsivo, desenvolvido com HTML5, CSS3 e JavaScript vanilla. O sistema foi projetado para gerenciar relatórios financeiros, estoque, cashback de clientes e análise de faturamento por segmento.

## Características Principais

### 1. **Design Corporativo e Moderno**
- Interface escura com gradientes suaves
- Tema inspirado em plataformas SaaS modernas
- Verde como cor de destaque (#1ED760)
- Tipografia sem serifa (system fonts)
- Responsivo para todos os dispositivos

### 2. **Menu Lateral Inteligente**
- 4 módulos principais acessíveis
- Indicador visual do módulo ativo
- Colapsável em dispositivos móveis
- Ícones minimalistas e claros

### 3. **Header Superior**
- Título dinâmico da página
- Botão de notificações com badge
- Perfil do usuário
- Responsivo para mobile

### 4. **Módulos Disponíveis**

#### 📊 Relatório de Faturamento
- **Métricas:**
  - Faturamento do Mês
  - Faturamento do Dia
  - Ticket Médio
  - Crescimento Percentual

- **Gráfico interativo** de faturamento mensal (Line Chart)
- **Tabela de histórico** com busca e filtros
- Status de pagamento (Pago, Pendente)

#### 📦 Estoque Mínimo
- **Alerta de estoque crítico**
- Tabela com produtos abaixo do estoque mínimo
- Destaque visual para itens críticos
- Filtros por status
- Ações para reabastecimento

#### 💳 Cashback Clientes
- **Métricas variadas:**
  - Total acumulado
  - Resgatado no mês
  - Clientes ativos
  - Taxa média

- **Ranking de clientes** com maior cashback
- **Histórico de transações** (créditos e resgates)
- Filtros por tipo de operação

#### 📈 Faturamento por Segmento
- **Gráfico de distribuição** (Doughnut Chart)
- Análise por segmento:
  - Varejo
  - Atacado
  - Corporate
- **Tabela analítica** com percentuais e comparações
- Indicadores de crescimento

## Estrutura de Arquivos

```
Ofer portal automatico/
├── index.html          # Estrutura HTML principal
├── style.css          # Estilos e temas
├── main.js            # Lógica interativa
├── server.js          # Servidor Express (opcional)
├── package.json       # Dependências do projeto
└── README.md          # Este arquivo
```

## Instalação e Uso

### Opção 1: Direto no Navegador (Sem Servidor)

1. Abra o arquivo `index.html` diretamente no navegador
2. O portal funcionará completamente offline

### Opção 2: Com Servidor Node.js

#### Pré-requisitos
- Node.js 14.x ou superior
- npm ou yarn

#### Passos
```bash
# 1. Navegar até a pasta do projeto
cd "Ofer portal automatico"

# 2. Instalar dependências
npm install

# 3. Iniciar o servidor
npm start

# 4. Abrir no navegador
# Acesse http://localhost:3000
```

#### Desenvolvimento com Hot Reload
```bash
npm run dev
```

## Funcionalidades Interativas

### ✅ Navegação de Módulos
- Clique em qualquer item do menu para alternar entre modules
- O título da página atualiza automaticamente
- Animação suave entre transições

### ✅ Busca em Tabelas
- Campo de busca integrado em cada tabela
- Filtra dados em tempo real
- Case-insensitive (maiúscula/minúscula)

### ✅ Filtros
- Selects para filtrar por período, tipo, status
- Atualizações visuais instantâneas

### ✅ Gráficos Interativos
- Construídos com Chart.js 3.9.1
- Hover interativo com informações
- Responsivos e redimensionáveis

### ✅ Menu Mobile
- Sidebar colapsável em telas pequenas
- Toggle button no header
- Fecha automaticamente ao navegar

### ✅ Notificações
- Sistema de notificações toast
- Diferentes tipos: success, error, info
- Auto-dismiss após 3 segundos

## Cores e Tema

| Elemento | Cor | Código Hex |
|----------|-----|-----------|
| Fundo Principal | Escuro Profundo | #0B0F14 |
| Verde Destaque | Verde Neon | #1ED760 |
| Texto Principal | Branco | #FFFFFF |
| Texto Secundário | Cinza | #AAB3BD |
| Bordas | Cinza Escuro | #2F3A47 |

## Responsividade

- **Desktop (1200px+):** Layout completo com sidebar expandido
- **Tablet (768px-1199px):** Menu colapsável, métricas em 2 colunas
- **Mobile (<768px):** Menu em hamburger, layout único coluna

## APIs (Simples para Integração)

Se usar o servidor Node.js, as seguintes rotas estão disponíveis:

```
GET  /                    - Portal principal (HTML)
GET  /api/health          - Status do servidor
GET  /api/faturamento     - Dados de faturamento
GET  /api/estoque         - Dados de estoque
GET  /api/cashback        - Dados de cashback
GET  /api/segmentos       - Dados de segmentos
```

### Exemplo de Integração com API:

```javascript
fetch('/api/faturamento')
    .then(res => res.json())
    .then(data => {
        // Usar os dados do servidor
        console.log(data);
    });
```

## Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Grid, Flexbox, Gradientes
- **JavaScript vanilla** - Sem dependências (exceto Chart.js)
- **Chart.js 3.9.1** - Gráficos interativos
- **Express.js** - Servidor (opcional)

## Personalizações

### Alterar Cores

Edite as variáveis CSS em `style.css`:

```css
:root {
    --bg-primary: #0B0F14;
    --green-accent: #1ED760;
    /* etc */
}
```

### Adicionar Novo Módulo

1. Adicionar item no menu HTML
2. Criar seção `.module` no conteúdo
3. Adicionar case no `navigateToModule()` em `main.js`
4. Definir estilos no CSS

### Integrar dados Real

Substitua os dados simulados nas tabelas e gráficos com chamadas reais da API:

```javascript
async function loadData() {
    const response = await fetch('/api/faturamento');
    const data = await response.json();
    updateCharts(data);
}
```

## Performance

- ⚡ Carregamento rápido (sem build necessário)
- 📊 Gráficos otimizados com Chart.js
- 🎨 CSS minificado (implementar em produção)
- 📱 Mobile-first design
- ♿ Semântica HTML5 para acessibilidade

## Suporte e Manutenção

### Verificar Erros
Abra o console do navegador (F12) para ver:
- Status do servidor
- Warnings sobre Chart.js
- Logs de carregamento

### Log de Versão
```
Gestor Portal Administrativo v1.0
Sistema carregado com sucesso!
```

## Roadmap Futuro

- [ ] Sistema de autenticação
- [ ] Conexão com banco de dados real
- [ ] Exportação de relatórios (PDF, Excel)
- [ ] Dashboard personalizável por usuário
- [ ] Modo claro (Light Theme)
- [ ] Integração com APIs externas
- [ ] Sistema de permissões
- [ ] Auditoria e logs

## Autor

**Desenvolvido para:** Ofer Automático  
**Versão:** 1.0.0  
**Licença:** MIT

---

**Desenvolvido com ❤️ usando HTML5, CSS3 e JavaScript**
