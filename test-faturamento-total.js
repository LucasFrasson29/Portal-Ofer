/**
 * Script de teste para o filtro "Faturamento Total"
 */

const BASE_URL = 'http://localhost:3000';

async function testFaturamento(description, url) {
    try {
        console.log(`\n📊 ${description}`);
        console.log(`   URL: ${url}`);
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (response.ok) {
            console.log(`   ✅ Status: 200`);
            console.log(`   📈 Tipo: ${data.tipo}`);
            console.log(`   👤 Vendedor/Label: ${data.vendedor}`);
            console.log(`   📍 Meses: ${data.meses?.length || 0}`);
            if (data.meses && data.meses.length > 0) {
                console.log(`   📅 Período: ${data.meses[0]} até ${data.meses[data.meses.length - 1]}`);
            }
            console.log(`   💰 Total: R$ ${data.total?.toLocaleString('pt-BR') || 'N/A'}`);
            
            // Amostra de valores
            if (data.valores && data.valores.length > 0) {
                console.log(`   Amostra: ${data.meses[0]} = R$ ${data.valores[0]?.toLocaleString('pt-BR')}`);
            }
        } else {
            console.log(`   ❌ Status: ${response.status}`);
            console.log(`   Erro:`, data.error);
        }
        return data;
    } catch (error) {
        console.error(`   ❌ Erro: ${error.message}`);
        return null;
    }
}

async function runTests() {
    console.log('╔════════════════════════════════════════════╗');
    console.log('║  TESTE DO FILTRO FATURAMENTO TOTAL        ║');
    console.log('╚════════════════════════════════════════════╝');
    
    // Teste 1: Faturamento Total (novo)
    await testFaturamento(
        'Faturamento TOTAL (E108:F146)',
        `${BASE_URL}/api/faturamento-12meses?tipo=Faturamento Total`
    );
    
    // Teste 2: Faturamento do Jonatas (existente)
    await testFaturamento(
        'Faturamento JONATAS (E79:F95)',
        `${BASE_URL}/api/faturamento-12meses?vendedor=Jonatas`
    );
    
    // Teste 3: Faturamento do Rodrigo (existente)
    await testFaturamento(
        'Faturamento RODRIGO (E53:F78)',
        `${BASE_URL}/api/faturamento-12meses?vendedor=Rodrigo`
    );
    
    // Teste 4: Faturamento de Rod Romano (existente)
    await testFaturamento(
        'Faturamento ROD ROMANO (E1:F52)',
        `${BASE_URL}/api/faturamento-12meses?vendedor=Rod Romano`
    );
    
    console.log('\n╔════════════════════════════════════════════╗');
    console.log('║  RESUMO DOS INTERVALOS                    ║');
    console.log('║  Rod Romano: E1:F52                       ║');
    console.log('║  Rodrigo: E53:F78                         ║');
    console.log('║  Jonatas: E79:F95                         ║');
    console.log('║  TOTAL: E108:F146                         ║');
    console.log('╚════════════════════════════════════════════╝\n');
}

runTests();
