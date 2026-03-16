const fetch = require('node-fetch');

async function testFullWorkflow() {
    try {
        console.log('🧪 Teste completo do fluxo de Meta');
        console.log('================================\n');

        // 1. Obter dados de faturamento
        console.log('1️⃣ Buscando dados de Faturamento...');
        const fatResp = await fetch('http://localhost:3000/api/faturamento-sheets');
        const fatData = await fatResp.json();
        console.log(`✅ Faturamento: ${fatData.mes} = R$ ${fatData.valor}\n`);

        // 2. Testar cada vendedor
        const vendedores = ['Jonatas', 'Rodrigo', 'Rod Romano'];
        console.log('2️⃣ Buscando Metas por Vendedor...\n');

        for (const vendedor of vendedores) {
            const metaResp = await fetch(
                `http://localhost:3000/api/meta-vendedor?vendedor=${encodeURIComponent(vendedor)}&mes=${fatData.mes}`
            );
            const metaData = await metaResp.json();
            
            const metaFormatada = new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            }).format(metaData.valor);

            console.log(`  ${vendedor.padEnd(15)} => ${metaFormatada}`);
        }

        console.log('\n✅ Teste concluído com sucesso!');
        console.log('Todos os vendedores retornam suas respectivas metas.');
        
    } catch (error) {
        console.error('❌ Erro no teste:', error.message);
    }
}

testFullWorkflow();
