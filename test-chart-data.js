const fetch = require('node-fetch');

async function testarGrafico() {
    try {
        console.log('🧪 Testando endpoint de 12 meses\n');
        
        const vendedores = ['Jonatas', 'Rodrigo', 'Rod Romano'];
        
        for (const vendedor of vendedores) {
            const resp = await fetch(`http://localhost:3000/api/faturamento-12meses?vendedor=${encodeURIComponent(vendedor)}`);
            const data = await resp.json();
            
            console.log(`\n📊 ${vendedor}:`);
            console.log(`  Meses: ${data.meses?.length || 0}`);
            if (data.meses && data.meses.length > 0) {
                console.log(`  Período: ${data.meses[0]} até ${data.meses[data.meses.length - 1]}`);
                console.log(`  Total: R$ ${data.total?.toLocaleString('pt-BR') || 0}`);
                console.log(`  Primeiros 3 valores: ${data.valores?.slice(0, 3).map(v => v.toLocaleString('pt-BR')).join(', ')}`);
            }
        }
        
    } catch (error) {
        console.error('❌ Erro:', error.message);
    }
}

testarGrafico();
