/**
 * Script de teste para o endpoint /api/faturamento-historico
 */

const BASE_URL = 'http://localhost:3000';

async function testHistorico(description, url) {
    try {
        console.log(`\n📊 ${description}`);
        console.log(`   URL: ${url}`);
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (response.ok) {
            console.log(`   ✅ Status: 200`);
            console.log(`   📋 Total de registros: ${data.count}`);
            console.log(`   💰 Total: R$ ${data.total?.toLocaleString('pt-BR') || 'N/A'}`);
            console.log(`   👤 Filtro: ${data.vendedor}`);
            
            if (data.faturamentos && data.faturamentos.length > 0) {
                console.log(`\n   📝 Primeiros 3 registros:`);
                for (let i = 0; i < Math.min(3, data.faturamentos.length); i++) {
                    const item = data.faturamentos[i];
                    console.log(`   ${i + 1}. ${item.data} | ${item.cliente} | R$ ${item.valorLiquido.toLocaleString('pt-BR')}`);
                }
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
    console.log('║  TESTE DO HISTÓRICO DE FATURAMENTOS       ║');
    console.log('╚════════════════════════════════════════════╝');
    
    // Teste 1: Todos os registros
    await testHistorico(
        'Histórico completo (todos os vendedores)',
        `${BASE_URL}/api/faturamento-historico`
    );
    
    // Teste 2: Apenas Jonatas
    await testHistorico(
        'Histórico filtrado por Jonatas',
        `${BASE_URL}/api/faturamento-historico?vendedor=Jonatas`
    );
    
    // Teste 3: Apenas Rodrigo
    await testHistorico(
        'Histórico filtrado por Rodrigo',
        `${BASE_URL}/api/faturamento-historico?vendedor=Rodrigo`
    );
    
    // Teste 4: Apenas Rod Romano
    await testHistorico(
        'Histórico filtrado por Rod Romano',
        `${BASE_URL}/api/faturamento-historico?vendedor=Rod Romano`
    );
    
    console.log('\n╔════════════════════════════════════════════╗');
    console.log('║  TESTES COMPLETOS                         ║');
    console.log('╚════════════════════════════════════════════╝\n');
}

runTests();
