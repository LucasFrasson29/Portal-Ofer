// ==========================================
// VARIÁVEIS GLOBAIS
// ==========================================
let faturamentoHistoricoData = []; // Armazena todos os dados carregados
let currentVendedor = null;
let currentTipoFiltro = null;

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupMenuNavigation();
    setupMobileMenu();
    setupRelatorioNavigation();
    loadFaturamentoDataFromSheets();
    loadFaturamentoHistorico(); // Carregar histórico de faturamentos
    initializeCharts();
    setupInteractions();
}

// ==========================================
// NAVEGAÇÃO DO MENU
// ==========================================

function setupMenuNavigation() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const moduleName = this.getAttribute('data-module');
            navigateToModule(moduleName);
            
            // Atualizar estado do menu
            menuItems.forEach(m => m.classList.remove('active'));
            this.classList.add('active');
            
            // Fechar menu mobile se estiver aberto
            const sidebar = document.getElementById('sidebar');
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
            }
        });
    });
}

function navigateToModule(moduleName) {
    // Esconder todos os módulos
    const modules = document.querySelectorAll('.module');
    modules.forEach(m => m.classList.remove('active'));
    
    // Mostrar módulo selecionado
    const selectedModule = document.getElementById(moduleName + '-module');
    if (selectedModule) {
        selectedModule.classList.add('active');
    }
    
    // Atualizar título da página
    const titles = {
        'faturamento': 'Relatório de Faturamento',
        'estoque': 'Estoque Mínimo',
        'cashback': 'Cashback Clientes',
        'segmento': 'Faturamento por Segmento'
    };
    
    document.getElementById('pageTitle').textContent = titles[moduleName] || 'Gestor';
    
    // Rolar para o topo
    document.querySelector('.content').scrollTop = 0;
}

// ==========================================
// MENU MOBILE
// ==========================================

function setupMobileMenu() {
    const toggleSidebarDesktop = document.getElementById('toggleSidebar');
    const toggleSidebarMobile = document.getElementById('toggleSidebarMobile');
    const sidebar = document.getElementById('sidebar');
    
    // Toggle desktop
    if (toggleSidebarDesktop) {
        toggleSidebarDesktop.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });
    }
    
    // Toggle mobile
    if (toggleSidebarMobile) {
        toggleSidebarMobile.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });
    }
    
    // Fechar sidebar ao clicar fora (mobile)
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !toggleSidebarMobile.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });
}

// ==========================================
// CARREGAMENTO DE DADOS - GOOGLE SHEETS
// ==========================================

function loadFaturamentoDataFromSheets() {
    console.log('🔄 Iniciando carregamento de dados da Google Sheets...');
    
    fetch('/api/faturamento-sheets')
        .then(response => {
            console.log(`📡 Resposta recebida: status ${response.status}`);
            return response.json();
        })
        .then(data => {
            console.log('📦 Dados recebidos:', data);
            
            // Verificar se há dados válidos
            if (data.valor !== undefined && data.valor !== null && data.valor > 0) {
                console.log(`✅ Dados válidos encontrados: ${data.mes} = R$ ${data.valor}`);
                updateMetricCard(0, data.valor, data.mes);
            } else {
                console.warn('⚠️ Dados inválidos recebidos:', data.message || 'Valor nulo ou zero');
                // Usar valores padrão se não encontrar dados
                updateMetricCard(0, 125450.00, 'Novembro');
            }
        })
        .catch(error => {
            console.error('❌ Erro ao buscar dados da Google Sheets:', error);
            // Usar valores padrão em caso de erro
            updateMetricCard(0, 125450.00, 'Novembro');
        });
}

function updateMetricCard(cardIndex, valor, mes) {
    console.log(`📝 Atualizando card ${cardIndex} com: ${mes} = R$ ${valor}`);
    
    const metricCards = document.querySelectorAll('.metric-card');
    
    if (cardIndex < metricCards.length) {
        const card = metricCards[cardIndex];
        const metricValue = card.querySelector('.metric-value');
        
        if (metricValue) {
            // Formatar o valor em Reais
            const valorFormatado = new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            }).format(valor);
            
            metricValue.textContent = valorFormatado;
            
            // Opcional: atualizar label com mês
            const metricLabel = card.querySelector('.metric-label');
            if (metricLabel && mes) {
                metricLabel.textContent = `Faturamento - ${mes}`;
            }
            
            console.log(`✓ Card atualizado: ${valorFormatado}`);
        }
    } else {
        console.error(`❌ Card ${cardIndex} não encontrado`);
    }
}

// Função específica para atualizar o card de Meta
function updateMetaCard(valorMeta, nomeVendedor) {
    console.log(`📊 Atualizando Meta Card: ${nomeVendedor} = R$ ${valorMeta}`);
    
    const metaCard = document.getElementById('metaCard');
    if (!metaCard) {
        console.error('❌ Card de Meta não encontrado');
        return;
    }
    
    const metricValue = metaCard.querySelector('.metric-value');
    const metricLabel = metaCard.querySelector('.metric-label');
    const metricChange = metaCard.querySelector('.metric-change');
    
    if (metricValue) {
        // Formatar o valor em Reais
        const valorFormatado = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valorMeta);
        
        metricValue.textContent = valorFormatado;
    }
    
    if (metricLabel) {
        metricLabel.textContent = `Meta: ${nomeVendedor}`;
    }

    // Buscar faturamento atual para calcular porcentagem
    const faturamentoCard = document.querySelector('.metric-card');
    const mesText = faturamentoCard?.querySelector('.metric-label')?.textContent || '';
    const mesMatch = mesText.match(/(\w+-\d+)/);
    const mes = mesMatch ? mesMatch[0] : 'mar.-26';
    
    console.log(`📈 Buscando faturamento atual: ${nomeVendedor} / ${mes}`);
    
    fetch(`/api/faturamento-vendedor?vendedor=${encodeURIComponent(nomeVendedor)}&mes=${mes}`)
        .then(response => response.json())
        .then(data => {
            console.log('💰 Faturamento atual recebido:', data);
            
            if (data.valor >= 0 && valorMeta > 0) {
                // Calcular porcentagem que falta
                const percentualFaltante = ((valorMeta - data.valor) / valorMeta) * 100;
                const percentualAlcancado = 100 - percentualFaltante;
                
                if (metricChange) {
                    // Mostrar percentual alcançado se for positivo
                    if (percentualAlcancado >= 0) {
                        metricChange.textContent = `${percentualAlcancado.toFixed(1)}%`;
                        metricChange.classList.remove('negative');
                        if (percentualAlcancado >= 100) {
                            metricChange.classList.add('positive');
                        } else {
                            metricChange.classList.remove('positive');
                        }
                    } else {
                        metricChange.textContent = `${percentualFaltante.toFixed(1)}%`;
                        metricChange.classList.add('negative');
                    }
                }
                
                console.log(`✅ Percentual alcançado: ${percentualAlcancado.toFixed(1)}%`);
            }
        })
        .catch(error => {
            console.error('❌ Erro ao buscar faturamento:', error);
            if (metricChange) {
                metricChange.textContent = '--';
            }
        });
    
    console.log(`✅ Meta Card atualizado`);
}

// ==========================================
// HISTÓRICO DE FATURAMENTOS
// ==========================================

function loadFaturamentoHistorico(vendedor = null) {
    console.log(`🔍 Carregando histórico de faturamentos${vendedor ? ` (${vendedor})` : ''}`);
    
    const url = vendedor 
        ? `/api/faturamento-historico?vendedor=${encodeURIComponent(vendedor)}`
        : '/api/faturamento-historico';
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(`✅ ${data.count} registros carregados`);
            renderFaturamentoTable(data.faturamentos);
        })
        .catch(error => {
            console.error('❌ Erro ao carregar histórico:', error);
        });
}

function renderFaturamentoTable(faturamentos) {
    faturamentoHistoricoData = faturamentos || [];
    const tbody = document.getElementById('faturamento-historico-tbody');
    if (!tbody) {
        console.error('❌ Elemento tbody não encontrado');
        return;
    }
    tbody.innerHTML = '';
    if (faturamentos && faturamentos.length > 0) {
        faturamentos.forEach(item => {
            const tr = document.createElement('tr');
            const valorFormatado = new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            }).format(item.valorLiquido);
            tr.innerHTML = `
                <td>${item.data || '-'}</td>
                <td>${item.cliente || '-'}</td>
                <td>${item.produtos || '-'}</td>
                <td>${valorFormatado}</td>
                <td>${item.notaFiscal || '-'}</td>
                <td><button class="btn-action">Ver</button></td>
            `;
            tbody.appendChild(tr);
        });
        console.log(`📊 Tabela renderizada com ${faturamentos.length} registros`);
    } else {
        const tr = document.createElement('tr');
        tr.innerHTML = '<td colspan="6" style="text-align: center; padding: 20px;">Nenhum registro encontrado</td>';
        tbody.appendChild(tr);
    }
}

// ==========================================
// FILTRO DE PERÍODO E CLIENTE
// ==========================================

function filterHistoricoByPeriod(periodo) {
    console.log(`🔍 Filtrando histórico por período: ${periodo}`);
    
    if (!faturamentoHistoricoData || faturamentoHistoricoData.length === 0) {
        console.warn('⚠️ Sem dados para filtrar');
        return;
    }
    
    let datasFiltradas = [...faturamentoHistoricoData];
    
    if (periodo !== 'todos') {
        const hoje = new Date();
        let dataLimite = new Date();
        
        if (periodo === 'mes') {
            // Obter o último mês único do relatório
            const meses = [...new Set(datasFiltradas.map(item => item.mesAno))];
            const ultimoMes = meses[meses.length - 1]; // Pega o último mês
            
            if (ultimoMes) {
                datasFiltradas = datasFiltradas.filter(item => item.mesAno === ultimoMes);
                console.log(`✅ Filtrado para mês: ${ultimoMes} (${datasFiltradas.length} registros)`);
            }
        } else if (periodo === '30dias') {
            dataLimite.setDate(hoje.getDate() - 30);
            datasFiltradas = datasFiltradas.filter(item => {
                const dataParts = item.data.split('/');
                const itemDate = new Date(dataParts[2], dataParts[1] - 1, dataParts[0]);
                return itemDate >= dataLimite;
            });
            console.log(`✅ Filtrado para últimos 30 dias (${datasFiltradas.length} registros)`);
        } else if (periodo === '90dias') {
            dataLimite.setDate(hoje.getDate() - 90);
            datasFiltradas = datasFiltradas.filter(item => {
                const dataParts = item.data.split('/');
                const itemDate = new Date(dataParts[2], dataParts[1] - 1, dataParts[0]);
                return itemDate >= dataLimite;
            });
            console.log(`✅ Filtrado para últimos 90 dias (${datasFiltradas.length} registros)`);
        }
    }
    
    renderFaturamentoTable(datasFiltradas);
}

// ==========================================
// NAVEGAÇÃO PARA RELATÓRIO AUTOMÁTICO
// ==========================================

function setupRelatorioNavigation() {
    // Botão de relatório no sidebar
    const btnRelatorioSidebar = document.getElementById('btnRelatorioAutomatico');
    if (btnRelatorioSidebar) {
        btnRelatorioSidebar.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'http://localhost:3001';
        });
    }
    
    // Botão de relatório no módulo de faturamento
    const btnRelatorioBillingModule = document.getElementById('btnAbrirRelatorioAutomatico');
    if (btnRelatorioBillingModule) {
        btnRelatorioBillingModule.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'http://localhost:3001';
        });
    }
}

// ==========================================
// GRÁFICOS
// ==========================================

let faturamentoChart = null;
let segmentoChart = null;

function initializeCharts() {
    // Verificar se Chart.js está carregado
    if (!window.Chart) {
        console.warn('Chart.js não foi carregado');
        return;
    }
    
    // Configurar cores padrão do Chart.js
    Chart.defaults.color = '#AAB3BD';
    Chart.defaults.borderColor = '#2F3A47';
    Chart.defaults.elements.line.borderWidth = 2;
    Chart.defaults.elements.line.tension = 0.4;
    
    initFaturamentoChart();
    initSegmentoChart();
}

function initFaturamentoChart() {
    const ctx = document.getElementById('faturamentoChart');
    
    if (!ctx) return;
    
    if (faturamentoChart) {
        faturamentoChart.destroy();
    }
    
    faturamentoChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
            datasets: [
                {
                    label: 'Faturamento Jonatas',
                    data: [45000, 52000, 65000, 58000, 72000, 81000, 78000, 89000, 95000, 88000, 125450, 142000],
                    borderColor: '#3988dd',
                    backgroundColor: 'rgba(57, 136, 221, 0.1)',
                    fill: true,
                    pointBackgroundColor: '#3988dd',
                    pointBorderColor: '#0B0F14',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    pointHoverBackgroundColor: '#2563c9'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: '#FFFFFF',
                        font: {
                            weight: 'bold',
                            size: 13
                        },
                        padding: 20
                    }
                },
                filler: {
                    propagate: true
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#AAB3BD',
                        font: {
                            size: 12
                        },
                        callback: function(value) {
                            return 'R$ ' + value.toLocaleString('pt-BR');
                        }
                    },
                    grid: {
                        color: 'rgba(47, 58, 71, 0.2)',
                        drawBorder: false
                    }
                },
                x: {
                    ticks: {
                        color: '#AAB3BD',
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            }
        }
    });
    
    // Carregar os últimos 12 meses de faturamento do vendedor padrão (Jonatas)
    console.log('📊 Carregando dados de 12 meses para Jonatas...');
    fetch(`/api/faturamento-12meses?vendedor=Jonatas`)
        .then(response => response.json())
        .then(data => {
            if (data.meses && data.meses.length > 0 && faturamentoChart) {
                faturamentoChart.data.labels = data.meses;
                faturamentoChart.data.datasets[0].data = data.valores;
                faturamentoChart.update();
                console.log(`✅ Gráfico carregado com ${data.meses.length} meses (${data.meses[0]} até ${data.meses[data.meses.length - 1]})`);
            }
        })
        .catch(error => console.error('❌ Erro ao carregar dados:', error));
}

function initSegmentoChart() {
    const ctx = document.getElementById('segmentoChart');
    
    if (!ctx) return;
    
    if (segmentoChart) {
        segmentoChart.destroy();
    }
    
    segmentoChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Varejo', 'Atacado', 'Corporate'],
            datasets: [{
                data: [45890, 52340, 27220],
                backgroundColor: [
                    '#3988dd',
                    '#4BA0F8',
                    '#FF6B6B'
                ],
                borderColor: '#1A1F27',
                borderWidth: 2,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        color: '#FFFFFF',
                        font: {
                            weight: 'bold',
                            size: 13
                        },
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return context.label + ': R$ ' + context.parsed.toLocaleString('pt-BR') + ' (' + percentage + '%)';
                        }
                    }
                }
            }
        }
    });
}

// ==========================================
// INTERAÇÕES DIVERSAS
// ==========================================

function setupInteractions() {
    // Botões de ação
    setupActionButtons();
    
    // Filtros de gráfico
    setupFilterDropdowns();
    
    // Busca em tabelas
    setupTableSearch();
    
    // Notificações
    setupNotifications();
}

function setupActionButtons() {
    const actionButtons = document.querySelectorAll('.btn-action');
    
    actionButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Feedback visual
            const originalText = this.textContent;
            this.textContent = '✓ Processando...';
            this.style.opacity = '0.6';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.opacity = '1';
                
                // Aqui você pode adicionar lógica específica
                const row = this.closest('tr');
                if (row) {
                    showNotification('Ação executada com sucesso!', 'success');
                }
            }, 1000);
        });
    });
}

function setupTableSearch() {
    const searchInputs = document.querySelectorAll('.search-input');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const table = this.closest('.table-container').querySelector('.data-table');
            const rows = table.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        });
    });
    
    // Setup do filtro de período
    setupHistoricoFilters();
}

// ==========================================
// FILTROS DO HISTÓRICO DE FATURAMENTOS
// ==========================================

function setupHistoricoFilters() {
    const filterPeriodo = document.getElementById('filter-periodo');
    
    if (filterPeriodo) {
        filterPeriodo.addEventListener('change', function() {
            const periodo = this.value;
            console.log(`📅 Alterado filtro de período para: ${periodo}`);
            filterHistoricoByPeriod(periodo);
        });
    }
}

// ==========================================
// FILTROS DE GRÁFICO
// ==========================================

function setupFilterDropdowns() {
    // Dropdown Vendedor
    const btnVendedor = document.getElementById('btnVendedor');
    const dropdownVendedor = document.getElementById('dropdownVendedor');
    
    if (btnVendedor && dropdownVendedor) {
        btnVendedor.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdownVendedor.classList.toggle('active');
            // Fechar o outro dropdown
            document.getElementById('dropdownTipo')?.classList.remove('active');
        });
        
        // Items do dropdown Vendedor
        dropdownVendedor.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', function(e) {
                e.stopPropagation();
                const vendedor = this.textContent;
                const filter = this.getAttribute('data-filter');
                btnVendedor.innerHTML = `
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    ${vendedor}
                `;
                dropdownVendedor.classList.remove('active');
                
                // Buscar meta do vendedor selecionado
                console.log('🔍 Buscando meta para:', vendedor);
                // Usar o mês do card de Faturamento do Mês
                const faturamentoCard = document.querySelector('.metric-card');
                const mesText = faturamentoCard?.querySelector('.metric-label')?.textContent || '';
                const mesMatch = mesText.match(/(\w+-\d+)/);
                const mes = mesMatch ? mesMatch[0] : 'mar.-26';  // fallback para março
                
                // Chamar API para obter meta
                fetch(`/api/meta-vendedor?vendedor=${encodeURIComponent(vendedor)}&mes=${mes}`)
                    .then(response => response.json())
                    .then(data => {
                        console.log('📊 Meta recebida:', data);
                        if (data.valor > 0) {
                            updateMetaCard(data.valor, vendedor);
                        } else {
                            console.warn('⚠️ Meta inválida:', data);
                            updateMetaCard(0, vendedor);
                        }
                    })
                    .catch(error => {
                        console.error('❌ Erro ao buscar meta:', error);
                        updateMetaCard(0, vendedor);
                    });
                
                // Filtrar gráfico
                applyGraphFilter('vendedor', filter);
                
                // Carrega histórico filtrado por vendedor
                loadFaturamentoHistorico(vendedor);
            });
        });
    }
    
    // Dropdown Tipo
    const btnTipo = document.getElementById('btnTipo');
    const dropdownTipo = document.getElementById('dropdownTipo');
    
    if (btnTipo && dropdownTipo) {
        btnTipo.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdownTipo.classList.toggle('active');
            // Fechar o outro dropdown
            document.getElementById('dropdownVendedor')?.classList.remove('active');
        });
        
        // Items do dropdown Tipo
        dropdownTipo.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', function(e) {
                e.stopPropagation();
                const tipo = this.textContent;
                const filter = this.getAttribute('data-filter');
                btnTipo.innerHTML = `
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                        <polyline points="9 22 9 12 15 12 15 22"></polyline>
                    </svg>
                    ${tipo}
                `;
                dropdownTipo.classList.remove('active');
                
                // Aqui você pode adicionar lógica para filtrar o gráfico
                console.log('Filtro Tipo:', filter);
                applyGraphFilter('tipo', filter);
            });
        });
    }
    
    // Fechar dropdowns ao clicar fora
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.filtro-dropdown')) {
            dropdownVendedor?.classList.remove('active');
            dropdownTipo?.classList.remove('active');
        }
    });
}

// ==========================================
// APLICAR FILTROS DO GRÁFICO
// ==========================================

// Variáveis para rastrear estado dos filtros
currentVendedor = 'Jonatas';
currentTipoFiltro = 'mes-a-mes';

// Mapear filter values para nomes de vendedor
const vendedorMap = {
    'jonatas': 'Jonatas',
    'rod-romano': 'Rod Romano',
    'rodrigo': 'Rodrigo',
    'joao': 'João'
};

// Mapeador reverso de nomes para filter values
const filterTipoMap = {
    'mes-a-mes': 'Faturamento Mês a Mês',
    'do-mes': 'Faturamento Do Mês',
    'total': 'Faturamento Total'
};

// Função para aplicar filtros ao gráfico
function applyGraphFilter(filterType, filterValue) {
    console.log(`🔧 Aplicando filtro: ${filterType} = ${filterValue}`);
    
    // Atualizar estado
    if (filterType === 'vendedor') {
        currentVendedor = vendedorMap[filterValue] || filterValue;
    } else if (filterType === 'tipo') {
        currentTipoFiltro = filterValue;
    }
    
    // Atualizar título do gráfico
    const chartTitle = document.getElementById('chartTitle');
    if (chartTitle) {
        if (currentTipoFiltro === 'mes-a-mes' || currentTipoFiltro === 'total') {
            chartTitle.textContent = 'Faturamento Anual';
        } else {
            chartTitle.textContent = 'Faturamento Mensal';
        }
    }
    
    // Se for "Faturamento Mês a Mês", buscar dados reais
    if ((currentTipoFiltro === 'mes-a-mes' || currentTipoFiltro === 'total') && filterType === 'vendedor') {
        console.log(`📊 Buscando dados de faturamento para ${currentVendedor}...`);
        
        fetch(`/api/faturamento-12meses?vendedor=${encodeURIComponent(currentVendedor)}`)
            .then(response => response.json())
            .then(data => {
                console.log('📈 Dados recebidos:', data);
                
                if (data.meses && data.meses.length > 0) {
                    // Atualizar o gráfico com os dados reais
                    if (faturamentoChart) {
                        faturamentoChart.data.labels = data.meses;
                        faturamentoChart.data.datasets[0].data = data.valores;
                        faturamentoChart.data.datasets[0].label = `Faturamento ${currentVendedor}`;
                        faturamentoChart.update();
                        console.log(`✅ Gráfico atualizado com ${data.meses.length} meses`);
                    }
                }
            })
            .catch(error => {
                console.error('❌ Erro ao buscar dados:', error);
            });
    }
}

function setupNotifications() {
    const notificationBtn = document.querySelector('.notification-btn');
    
    if (notificationBtn) {
        notificationBtn.addEventListener('click', function() {
            showNotification('Você tem 3 notificações pendentes', 'info');
        });
    }
}

// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================

function showNotification(message, type = 'info') {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#3988dd' : type === 'error' ? '#FF6B6B' : '#4BA0F8'};
        color: white;
        padding: 16px 24px;
        border-radius: 10px;
        font-weight: 600;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 90%;
    `;
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Adicionar estilos de animação
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// RESPONSIVIDADE
// ==========================================

window.addEventListener('resize', function() {
    // Ajustar layout em mudança de tamanho
    if (window.innerWidth > 768) {
        document.getElementById('sidebar').classList.remove('open');
    }
});

// ==========================================
// INICIALIZAÇÃO DO TOOLTIP
// ==========================================

// Adicionar tooltips aos ícones (opcional)
function initTooltips() {
    const elements = document.querySelectorAll('[data-tooltip]');
    
    elements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.getAttribute('data-tooltip');
            tooltip.style.cssText = `
                position: absolute;
                background: #1A1F27;
                color: #3988dd;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                border: 1px solid #2F3A47;
                white-space: nowrap;
                pointer-events: none;
                z-index: 10000;
            `;
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = (rect.top - tooltip.offsetHeight - 8) + 'px';
            
            this.addEventListener('mouseleave', function() {
                tooltip.remove();
            });
        });
    });
}

// ==========================================
// MODO ESCURO (JÁ ESTÁ ATIVADO POR PADRÃO)
// ==========================================

// Você pode adicionar toggle de tema aqui se necessário
function toggleTheme() {
    // Implementação futura para alternância de tema
}

// ==========================================
// EXPORTAR DADOS (SIMULADO)
// ==========================================

function exportData(format = 'csv') {
    if (format === 'csv') {
        showNotification('Dados exportados como CSV com sucesso!', 'success');
    } else if (format === 'pdf') {
        showNotification('Relatório gerado como PDF!', 'success');
    }
}

// Setup do botão export
document.querySelectorAll('.btn-secondary').forEach(btn => {
    if (btn.textContent.includes('Exportar')) {
        btn.addEventListener('click', function() {
            exportData('csv');
        });
    }
});

// ==========================================
// PAGINAÇÃO
// ==========================================

function setupPagination() {
    const paginationBtns = document.querySelectorAll('.pagination-btn');
    
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Navegando para próxima página...', 'info');
            // Implementar lógica de paginação aqui
        });
    });
}

// Chamar setup de paginação
setupPagination();

// ==========================================
// VERSÃO DO SISTEMA
// ==========================================

console.log('%cOfer Portal Administrativo v1.0', 'color: #3988dd; font-size: 16px; font-weight: bold;');
console.log('%cSistema carregado com sucesso!', 'color: #4BA0F8; font-size: 12px;');
