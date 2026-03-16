/**
 * Script de teste para verificar os intervalos corrigidos
 */

const BASE_URL = 'http://localhost:3000';

async function testVendedor(vendedor) {
    try {
        console.log(`\n📊 Testando: ${vendedor}`);
        
        const response = await fetch(
            `${BASE_URL}/api/faturamento-12meses?vendedor=${encodeURIComponent(vendedor)}`
        );
        const data = await response.json();
        
        if (response.ok) {
            console.log(`   ✅ Total: R$ ${data.total?.toLocaleString('pt-BR') || 'N/A'}`);
            console.log(`   📈 Períodos: ${data.meses?.[0]} até ${data.meses?.[data.meses?.length - 1]}`);
            console.log(`   📍 Meses: ${data.meses?.length}`);
            
            // Mostra alguns valores de exemplo
            if (data.valores && data.valores.length > 0) {
                console.log(`   Amostra: ${data.meses?.[0]} = R$ ${data.valores?.[0]?.toLocaleString('pt-BR')}`);
            }
        } else {
            console.log(`   ❌ Erro: ${data.error}`);
        }
        return data;
    } catch (error) {
        console.error(`   ❌ Erro: ${error.message}`);
        return null;
    }
}

async function runTests() {
    console.log('╔═════════════════════════════════════════╗');
    console.log('║  TESTE DOS INTERVALOS CORRIGIDOS       ║');
    console.log('╚═════════════════════════════════════════╝');
    
    const vendedores = ['Rod Romano', 'Rodrigo', 'Jonatas'];
    
    for (const vendedor of vendedores) {
        await testVendedor(vendedor);
    }
    
    console.log('\n╔═════════════════════════════════════════╗');
    console.log('║  INTERVALOS ESPERADOS:                 ║');
    console.log('║  Rod Romano: E1:F52                    ║');
    console.log('║  Rodrigo: E53:F78                      ║');
    console.log('║  Jonatas: E79:F95                      ║');
    console.log('╚═════════════════════════════════════════╝\n');
}

runTests();
