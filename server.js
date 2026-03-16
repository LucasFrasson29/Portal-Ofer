// ==========================================
// SERVIDOR EXPRESS - OFER PORTAL
// ==========================================

const express = require('express');
const cors = require('cors');
const path = require('path');
const fetch = require('node-fetch');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Rota raiz - servir index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Rota de saúde da aplicação
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Ofer Portal está operacional',
        timestamp: new Date().toISOString()
    });
});

// Rota para obter dados simulados de faturamento
app.get('/api/faturamento', (req, res) => {
    res.json({
        mesAtual: 125450.00,
        diaAtual: 4250.90,
        ticketMedio: 1245.63,
        crescimento: 15.3,
        dados: [
            { mes: 'Jan', valor: 45000 },
            { mes: 'Fev', valor: 52000 },
            { mes: 'Mar', valor: 65000 },
            { mes: 'Abr', valor: 58000 },
            { mes: 'Mai', valor: 72000 },
            { mes: 'Jun', valor: 81000 },
            { mes: 'Jul', valor: 78000 },
            { mes: 'Ago', valor: 89000 },
            { mes: 'Set', valor: 95000 },
            { mes: 'Out', valor: 88000 },
            { mes: 'Nov', valor: 125450 }
        ]
    });
});

// Rota para obter dados de faturamento da Google Sheets
app.get('/api/faturamento-sheets', async (req, res) => {
    try {
        const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
        const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
        
        console.log('📊 Buscando dados da Google Sheets...');
        console.log(`   ID: ${spreadsheetId ? 'OK' : 'FALTANDO'}`);
        console.log(`   KEY: ${apiKey ? 'OK' : 'FALTANDO'}`);
        
        if (!spreadsheetId || !apiKey) {
            return res.status(400).json({
                error: 'Configuração não encontrada',
                message: 'Configure GOOGLE_SHEETS_ID e GOOGLE_SHEETS_API_KEY no .env'
            });
        }

        const range = 'E109:F152';
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            return res.status(response.status).json({
                error: `Erro HTTP ${response.status}`,
                details: await response.text()
            });
        }
        
        const data = await response.json();
        
        if (!data.values || data.values.length === 0) {
            return res.json({
                mes: 'Sem dados',
                valor: 0
            });
        }
        
        // Encontrar a última linha com informação
        let ultimaLinha = null;
        for (let i = data.values.length - 1; i >= 0; i--) {
            if (data.values[i] && data.values[i][0] && data.values[i][1]) {
                // Limpar e converter o valor
                let valorString = data.values[i][1].toString().trim();
                // Substituir vírgula por ponto e remover espaços
                valorString = valorString.replace(/\./g, '').replace(',', '.').trim();
                const valorNumerico = parseFloat(valorString) || 0;
                
                ultimaLinha = {
                    mes: data.values[i][0].trim(),
                    valor: valorNumerico
                };
                console.log(`✅ Dados: ${ultimaLinha.mes} = R$ ${ultimaLinha.valor}`);
                break;
            }
        }
        
        if (!ultimaLinha) {
            return res.json({
                mes: 'Sem dados',
                valor: 0
            });
        }
        
        res.json(ultimaLinha);
        
    } catch (error) {
        console.error('❌ Erro:', error.message);
        res.status(500).json({
            error: 'Erro ao buscar dados',
            message: error.message
        });
    }
});

// Rota para estoque mínimo
app.get('/api/estoque', (req, res) => {
    res.json({
        criticos: 6,
        baixos: 3,
        normais: 45,
        produtos: [
            {
                id: 1,
                nome: 'Produto A Premium',
                categoria: 'Eletrônicos',
                atual: 2,
                minimo: 15,
                status: 'critico'
            }
        ]
    });
});

// Rota para cashback
app.get('/api/cashback', (req, res) => {
    res.json({
        totalAcumulado: 18950.00,
        resgatadoMes: 2450.00,
        clientesAtivos: 45,
        taxaMedia: 2.5
    });
});

// Rota para segmentos
app.get('/api/segmentos', (req, res) => {
    res.json({
        segmentos: [
            { nome: 'Varejo', faturamento: 45890.00, percentual: 36, ticketMedio: 1145.00, vendas: 40 },
            { nome: 'Atacado', faturamento: 52340.00, percentual: 42, ticketMedio: 2617.00, vendas: 20 },
            { nome: 'Corporate', faturamento: 27220.00, percentual: 22, ticketMedio: 3402.50, vendas: 8 }
        ]
    });
});

// ==========================================
// ROTA PARA OBTER META POR VENDEDOR
// ==========================================
app.get('/api/meta-vendedor', async (req, res) => {
    try {
        const { vendedor, mes } = req.query;
        
        if (!vendedor || !mes) {
            return res.status(400).json({
                error: 'Parâmetros obrigatórios: vendedor, mes'
            });
        }

        console.log(`🔍 Buscando meta: Vendedor=${vendedor}, Mês=${mes}`);

        // Mapear abreviação de mês para nome completo
        const mapeadorMes = {
            'jan.-26': 'Janeiro',
            'fev.-26': 'Fevereiro',
            'mar.-26': 'Março',
            'abr.-26': 'Abril',
            'mai.-26': 'Maio',
            'jun.-26': 'Junho',
            'jul.-26': 'Julho',
            'ago.-26': 'Agosto',
            'set.-26': 'Setembro',
            'out.-26': 'Outubro',
            'nov.-26': 'Novembro',
            'dez.-26': 'Dezembro'
        };

        const mesNome = mapeadorMes[mes.toLowerCase()] || mes;

        // Construir URL para Google Sheets API
        // Intervalo F27:G40: Coluna F = Meta Rodrigo, Coluna G = Meta Jonatas
        const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
        const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
        const range = "'Metas 2026'!F27:G40";  // Intervalo atualizado
        
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;

        console.log('📡 Buscando dados da "Metas 2026"...');
        const response = await fetch(url);
        const data = await response.json();

        if (!data.values || data.values.length < 2) {
            return res.json({ mes, vendedor, valor: 0, aviso: 'Sem dados' });
        }

        // Linha 0 contém cabeçalho vazio
        // Linha 1 contém os nomes: [0] = "Meta Rodrigo", [1] = "Meta Jonatas"
        // Linhas 2+ contém os valores por mês (Janeiro, Fevereiro, Março, ...)
        const cabecalho = data.values[1] || [];
        console.log(`📋 Cabeçalho encontrado: [${cabecalho.join(' | ')}]`);

        // Encontrar o índice da coluna correta
        let indexColuna = -1;
        for (let i = 0; i < cabecalho.length; i++) {
            const col = cabecalho[i] || '';
            
            if (vendedor === 'Jonatas' && col.includes('Jonatas')) {
                indexColuna = i;
                break;
            } else if (vendedor === 'Rodrigo' && col.includes('Rodrigo')) {
                indexColuna = i;
                break;
            }
        }

        if (indexColuna === -1) {
            return res.status(400).json({
                error: `Vendedor '${vendedor}' não encontrado no intervalo F27:G40`,
                colunas: cabecalho,
                vendedoresDisponiveis: ['Jonatas', 'Rodrigo']
            });
        }

        console.log(`✅ Coluna encontrada no índice ${indexColuna}: "${cabecalho[indexColuna]}"`);

        // Procurar linha com o mês correspondente
        // Os dados começam na linha 2 (índice 2), cada linha representa um mês em ordem: Janeiro, Fevereiro, Março...
        // Janeiro = índice 2, Fevereiro = índice 3, Março = índice 4, etc.
        const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
        const mesIndex = meses.indexOf(mesNome);
        
        if (mesIndex === -1) {
            return res.json({
                mes, 
                vendedor, 
                valor: 0,
                aviso: `Mês '${mesNome}' não encontrado`
            });
        }

        // Linha do mês = 2 (primeira linha de dados) + índice do mês
        const linhaIndex = 2 + mesIndex;
        
        if (linhaIndex >= data.values.length) {
            return res.json({
                mes, 
                vendedor, 
                valor: 0,
                aviso: `Dados não disponíveis para ${mesNome}`
            });
        }

        const linha = data.values[linhaIndex];
        const metaValor = linha ? linha[indexColuna] : null;

        if (!metaValor) {
            return res.json({
                mes, 
                vendedor, 
                valor: 0,
                aviso: `Valor não encontrado para ${vendedor} em ${mesNome}`
            });
        }

        // Converter valor para número (remover formatação brasileira)
        let valorNumerico = 0;
        const valorString = String(metaValor)
            .replace(/\./g, '')      // remove mil separador (ponto)
            .replace(',', '.')       // converte vírgula decimal em ponto
            .trim();
        valorNumerico = parseFloat(valorString) || 0;

        console.log(`✅ Meta encontrada: ${mesNome} / ${vendedor} = R$ ${valorNumerico}`);

        res.json({
            mes,
            vendedor,
            valor: valorNumerico,
            original: metaValor
        });

    } catch (error) {
        console.error('❌ Erro ao buscar meta:', error.message);
        res.status(500).json({
            error: 'Erro ao buscar dados de meta',
            message: error.message
        });
    }
});

// ==========================================
// ROTA PARA OBTER FATURAMENTO ATUAL DO VENDEDOR
// ==========================================
app.get('/api/faturamento-vendedor', async (req, res) => {
    try {
        const { vendedor, mes } = req.query;
        
        if (!vendedor || !mes) {
            return res.status(400).json({
                error: 'Parâmetros obrigatórios: vendedor, mes'
            });
        }

        console.log(`🔍 Buscando faturamento atual: Vendedor=${vendedor}, Mês=${mes}`);

        // Mapear abreviação de mês para nome completo
        const mapeadorMes = {
            'jan.-26': 'jan.-26',
            'fev.-26': 'fev.-26',
            'mar.-26': 'mar.-26',
            'abr.-26': 'abr.-26',
            'mai.-26': 'mai.-26',
            'jun.-26': 'jun.-26',
            'jul.-26': 'jul.-26',
            'ago.-26': 'ago.-26',
            'set.-26': 'set.-26',
            'out.-26': 'out.-26',
            'nov.-26': 'nov.-26',
            'dez.-26': 'dez.-26'
        };

        const mesesBuscaShort = {
            'jan.-26': 'jan.-26',
            'fev.-26': 'fev.-26',
            'mar.-26': 'mar.-26',
            'abr.-26': 'abr.-26',
            'mai.-26': 'mai.-26',
            'jun.-26': 'jun.-26',
            'jul.-26': 'jul.-26',
            'ago.-26': 'ago.-26',
            'set.-26': 'set.-26',
            'out.-26': 'out.-26',
            'nov.-26': 'nov.-26',
            'dez.-26': 'dez.-26'
        };

        const mesesBuscaLong = {
            'jan.-26': 'janeiro',
            'fev.-26': 'fevereiro',
            'mar.-26': 'março',
            'abr.-26': 'abril',
            'mai.-26': 'maio',
            'jun.-26': 'junho',
            'jul.-26': 'julho',
            'ago.-26': 'agosto',
            'set.-26': 'setembro',
            'out.-26': 'outubro',
            'nov.-26': 'novembro',
            'dez.-26': 'dezembro'
        };

        const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
        const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
        let url, response, data;
        let faturamentoAtual = 0;

        // Diferentes ranges dependendo do vendedor
        const vendedorUpper = vendedor.toLowerCase();
        let range = '';

        if (vendedorUpper === 'rod romano') {
            // Rod Romano: E1:F52
            range = "'Faturamento'!E1:F52";
        } else if (vendedorUpper === 'rodrigo') {
            // Rodrigo: E53:F78
            range = "'Faturamento'!E53:F78";
        } else if (vendedorUpper === 'jonatas') {
            // Jonatas: E79:F95
            range = "'Faturamento'!E79:F95";
        } else {
            return res.status(400).json({
                error: `Vendedor '${vendedor}' não reconhecido`,
                vendedoresDisponiveis: ['Rod Romano', 'Rodrigo', 'Jonatas']
            });
        }

        console.log(`📡 Buscando de ${range}...`);
        url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;
        response = await fetch(url);
        data = await response.json();

        if (!data.values || data.values.length < 3) {
            return res.json({ vendedor, mes, valor: 0, aviso: 'Sem dados' });
        }

        // Procurar o mês nos dados
        // Estrutura de cada range:
        // Linha 0: vazia ou cabeçalho
        // Linha 1: nome do vendedor ou "Mês/ano"
        // Linha 2: "Mês/ano | Faturamento" ou dados
        // Linha 3+: dados com format "mês | valor"

        const mesParaBuscar = mes.toLowerCase(); // "mar.-26"
        
        // Procurar na seção a partir da linha que tem cabeçalho
        let startLine = 0;
        for (let i = 0; i < data.values.length; i++) {
            const linha = data.values[i];
            if (linha && linha[0] && linha[0].includes('Mês/ano')) {
                startLine = i + 1;  // Começar a procurar a partir da próxima linha
                break;
            }
        }

        // Procurar pelo mês
        for (let i = startLine; i < data.values.length; i++) {
            const linha = data.values[i];
            if (linha && linha[0] && linha[0].trim().toLowerCase() === mesParaBuscar) {
                // Encontrou o mês
                const valorString = (linha[1] || '').trim()
                    .replace(/\./g, '')      // remove mil separador
                    .replace(',', '.')       // converte vírgula decimal
                    .trim();
                faturamentoAtual = parseFloat(valorString) || 0;
                console.log(`✅ Faturamento encontrado: ${mes} / ${vendedor} = R$ ${faturamentoAtual}`);
                break;
            }
        }

        res.json({
            vendedor,
            mes,
            valor: faturamentoAtual,
            tipo: 'faturamento_atual'
        });

    } catch (error) {
        console.error('❌ Erro ao buscar faturamento:', error.message);
        res.status(500).json({
            error: 'Erro ao buscar dados de faturamento',
            message: error.message
        });
    }
});

// ==========================================
// ROTA PARA OBTER ÚLTIMOS 12 MESES DE FATURAMENTO
// ==========================================
app.get('/api/faturamento-12meses', async (req, res) => {
    try {
        const { vendedor, tipo } = req.query;
        
        // Verificar se é Faturamento Total
        const isFaturamentoTotal = tipo && tipo.toLowerCase().includes('total');
        
        if (!isFaturamentoTotal && !vendedor) {
            return res.status(400).json({
                error: 'Parâmetro obrigatório: vendedor (ou tipo=Faturamento Total)'
            });
        }

        const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
        const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
        let range = '';

        if (isFaturamentoTotal) {
            // Faturamento Total: intervalo E108:F146
            console.log(`🔍 Buscando últimos 12 meses de faturamento TOTAL`);
            range = "'Faturamento'!E108:F146";
        } else {
            // Faturamento por vendedor
            console.log(`🔍 Buscando últimos 12 meses de faturamento: Vendedor=${vendedor}`);

            // Diferentes ranges dependendo do vendedor
            const vendedorUpper = vendedor.toLowerCase();

            if (vendedorUpper === 'rod romano') {
                range = "'Faturamento'!E1:F52";
            } else if (vendedorUpper === 'rodrigo') {
                range = "'Faturamento'!E53:F78";
            } else if (vendedorUpper === 'jonatas') {
                range = "'Faturamento'!E79:F95";
            } else {
                return res.status(400).json({
                    error: `Vendedor '${vendedor}' não reconhecido`,
                    vendedoresDisponiveis: ['Rod Romano', 'Rodrigo', 'Jonatas']
                });
            }
        }

        console.log(`📡 Buscando de ${range}...`);
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;
        const response = await fetch(url);
        const data = await response.json();

        if (!data.values || data.values.length < 3) {
            return res.json({ 
                vendedor, 
                meses: [], 
                valores: [],
                aviso: 'Sem dados'
            });
        }

        // Encontrar a linha de cabeçalho "Mês/ano | Faturamento"
        let startLine = 0;
        for (let i = 0; i < data.values.length; i++) {
            const linha = data.values[i];
            if (linha && linha[0] && linha[0].includes('Mês/ano')) {
                startLine = i + 1;
                break;
            }
        }

        // Coletar todos os dados disponíveis
        const meses = [];
        const valores = [];

        for (let i = startLine; i < data.values.length; i++) {
            const linha = data.values[i];
            if (linha && linha[0] && linha[0].trim()) {
                const mes = linha[0].trim();
                const valorString = (linha[1] || '').trim()
                    .replace(/\./g, '')      // remove mil separador
                    .replace(',', '.')       // converte vírgula decimal
                    .trim();
                const valor = parseFloat(valorString) || 0;

                meses.push(mes);
                valores.push(valor);
            }
        }

        // Pegar apenas os últimos 12 meses
        const ultimosDocs = Math.min(12, meses.length);
        const mesesUltimos12 = meses.slice(-ultimosDocs);
        const valoresUltimos12 = valores.slice(-ultimosDocs);

        console.log(`✅ Faturamento encontrado: ${ultimosDocs} meses`);
        console.log(`   Períodos: ${mesesUltimos12[0]} a ${mesesUltimos12[mesesUltimos12.length - 1]}`);

        res.json({
            vendedor: isFaturamentoTotal ? 'Total' : vendedor,
            tipo: isFaturamentoTotal ? 'faturamento_total' : 'faturamento_vendedor',
            meses: mesesUltimos12,
            valores: valoresUltimos12,
            total: valoresUltimos12.reduce((a, b) => a + b, 0)
        });

    } catch (error) {
        console.error('❌ Erro ao buscar 12 meses:', error.message);
        res.status(500).json({
            error: 'Erro ao buscar dados de faturamento',
            message: error.message
        });
    }
});

// ==========================================
// HISTÓRICO DE FATURAMENTOS (NOTA A NOTA)
// ==========================================
app.get('/api/faturamento-historico', async (req, res) => {
    try {
        const { vendedor } = req.query;
        
        console.log(`🔍 Buscando histórico de faturamento${vendedor ? ` (vendedor: ${vendedor})` : ''}`);

        const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
        const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
        
        // Aba: "Faturamento Nota a Nota" (gid: 124317308)
        const range = "'Faturamento Nota a Nota'!A:V";
        
        console.log(`📡 Buscando de '${range}'...`);
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;
        const response = await fetch(url);
        const data = await response.json();

        if (!data.values || data.values.length < 2) {
            return res.json({ 
                faturamentos: [],
                total: 0,
                aviso: 'Sem dados'
            });
        }

        // Encontrar cabeçalho
        let headerIndex = 0;
        for (let i = 0; i < data.values.length; i++) {
            const linha = data.values[i];
            if (linha && linha[0] && (linha[0].toLowerCase().includes('data') || i === 0)) {
                headerIndex = i + 1;
                break;
            }
        }

        // Coletar dados
        const faturamentos = [];
        
        for (let i = headerIndex; i < data.values.length; i++) {
            const linha = data.values[i];
            
            // Validar linha
            if (!linha || !linha[0]) continue;
            
            // Extrair colunas
            const data_valor = linha[0]?.trim() || '';
            const mesAno = linha[1]?.trim() || '';
            const vendedor_linha = linha[4]?.trim() || ''; // Coluna E (índice 4)
            const cliente = linha[7]?.trim() || ''; // Coluna H (índice 7)
            const produtos = linha[13]?.trim() || ''; // Coluna N (índice 13)
            const quantidade = linha[17]?.trim() || ''; // Coluna R (índice 17)
            const valorLiquido = linha[21]?.trim() || ''; // Coluna V (índice 21)
            
            // Pular linhas de cabeçalho
            if (data_valor.toLowerCase() === 'data' || mesAno.toLowerCase() === 'mês/ano') {
                continue;
            }
            
            // Pular linhas sem data ou mes
            if (!data_valor || !mesAno) {
                continue;
            }
            
            // Se tem filtro de vendedor, filtrar
            if (vendedor && vendedor_linha.toLowerCase() !== vendedor.toLowerCase()) {
                continue;
            }
            
            // Parse do valor
            let valorNumerico = 0;
            if (valorLiquido) {
                const valorLimpo = valorLiquido
                    .replace(/R\$\s*/, '')
                    .replace(/\./g, '')
                    .replace(',', '.')
                    .trim();
                valorNumerico = parseFloat(valorLimpo) || 0;
            }
            
            // Pular registros com valor zerado
            if (valorNumerico === 0) {
                continue;
            }
            
            faturamentos.push({
                data: data_valor,
                mesAno: mesAno,
                vendedor: vendedor_linha || 'N/A',
                cliente: cliente || 'N/A',
                produtos: produtos || 'N/A',
                quantidade: quantidade || '-',
                valorLiquido: valorNumerico,
                notaFiscal: `NF-${i}` // Placeholder para nota fiscal
            });
        }

        console.log(`✅ ${faturamentos.length} registros encontrados${vendedor ? ` (${vendedor})` : ''}`);

        const total = faturamentos.reduce((sum, item) => sum + item.valorLiquido, 0);

        res.json({
            faturamentos,
            total,
            count: faturamentos.length,
            vendedor: vendedor || 'Todos'
        });

    } catch (error) {
        console.error('❌ Erro ao buscar histórico:', error.message);
        res.status(500).json({
            error: 'Erro ao buscar histórico de faturamentos',
            message: error.message
        });
    }
});

// Página 404

// Iniciar servidor
app.listen(PORT, () => {
    console.log('');
    console.log('╔════════════════════════════════════════╗');
    console.log('║      OFER - PORTAL ADMINISTRATIVO      ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('');
    console.log(`✓ Servidor iniciado na porta ${PORT}`);
    console.log(`✓ Acesse: http://localhost:${PORT}`);
    console.log('');
    console.log('Rotas disponíveis:');
    console.log(`  GET  /                            - Portal principal`);
    console.log(`  GET  /api/health                  - Status do servidor`);
    console.log(`  GET  /api/faturamento-sheets      - Dados da Google Sheets`);
    console.log(`  GET  /api/meta-vendedor           - Meta por vendedor e mês`);
    console.log(`  GET  /api/faturamento-vendedor    - Faturamento atual do vendedor`);
    console.log(`  GET  /api/faturamento-12meses     - Últimos 12 meses de faturamento`);
    console.log(`  GET  /api/faturamento-historico   - Histórico de faturamentos (Nota a Nota)`);
    console.log(`  GET  /api/estoque                 - Dados de estoque`);
    console.log(`  GET  /api/cashback                - Dados de cashback`);
    console.log(`  GET  /api/segmentos               - Dados de segmentos`);
    console.log('');
});

process.on('unhandledRejection', (reason) => {
    console.error('Erro não tratado:', reason);
});
