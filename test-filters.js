/**
 * Script de teste para verificar os filtros do gráfico de faturamento
 * Testa a API de 12 meses para cada vendedor
 */

const BASE_URL = 'http://localhost:3000';

async function testApi(endpoint, description) {
    try {
        console.log(`\n🧪 Teste: ${description}`);
        console.log(`   URL: ${BASE_URL}${endpoint}`);
        
        const response = await fetch(`${BASE_URL}${endpoint}`);
        const data = await response.json();
        
        if (response.ok) {
            console.log(`   ✅ Status: ${response.status}`);
            console.log(`   📊 Dados:`, JSON.stringify(data, null, 2));
        } else {
            console.log(`   ❌ Status: ${response.status}`);
            console.log(`   Erro:`, data);
        }
        return data;
    } catch (error) {
        console.error(`   ❌ Erro: ${error.message}`);
        return null;
    }
}

async function runTests() {
    console.log('╔════════════════════════════════════════╗');
    console.log('║  TESTES DOS FILTROS DO GRÁFICO       ║');
    console.log('╚════════════════════════════════════════╝');
    
    // Teste 1: Dados de Jonatas
    const jonatasData = await testApi(
        '/api/faturamento-12meses?vendedor=Jonatas',
        'Faturamento 12 meses - Jonatas'
    );
    
    // Teste 2: Dados de Rodrigo
    const rodrigoData = await testApi(
        '/api/faturamento-12meses?vendedor=Rodrigo',
        'Faturamento 12 meses - Rodrigo'
    );
    
    // Teste 3: Dados de Rod Romano
    const rodRomanoData = await testApi(
        '/api/faturamento-12meses?vendedor=Rod Romano',
        'Faturamento 12 meses - Rod Romano'
    );
    
    // Teste 4: Meta do Jonatas
    const jonataMeta = await testApi(
        '/api/meta-vendedor?vendedor=Jonatas&mes=mar.-26',
        'Meta do Jonatas - mar.-26'
    );
    
    // Teste 5: Faturamento atual do Jonatas
    const jonataFaturamento = await testApi(
        '/api/faturamento-vendedor?vendedor=Jonatas&mes=mar.-26',
        'Faturamento atual - Jonatas mar.-26'
    );
    
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║  RESUMO DOS TESTES                    ║');
    console.log('╚════════════════════════════════════════╝');
    
    if (jonatasData) {
        console.log(`\n✅ Jonatas: ${jonatasData.meses?.length || 0} meses carregados`);
        console.log(`   Total: R$ ${jonatasData.total?.toLocaleString('pt-BR') || 'N/A'}`);
    }
    
    if (rodrigoData) {
        console.log(`\n✅ Rodrigo: ${rodrigoData.meses?.length || 0} meses carregados`);
        console.log(`   Total: R$ ${rodrigoData.total?.toLocaleString('pt-BR') || 'N/A'}`);
    }
    
    if (rodRomanoData) {
        console.log(`\n✅ Rod Romano: ${rodRomanoData.meses?.length || 0} meses carregados`);
        console.log(`   Total: R$ ${rodRomanoData.total?.toLocaleString('pt-BR') || 'N/A'}`);
    }
    
    console.log('\n✅ Todos os testes concluídos!');
}

// Executar testes
runTests();
