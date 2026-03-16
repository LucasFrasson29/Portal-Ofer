const fetch = require('node-fetch');

async function testarEndpoints() {
    try {
        console.log('🧪 Testando endpoints de meta e faturamento\n');
        
        // Testar para Rodrigo
        console.log('📊 RODRIGO (mar.-26):');
        const metaResp = await fetch('http://localhost:3000/api/meta-vendedor?vendedor=Rodrigo&mes=mar.-26');
        const metaData = await metaResp.json();
        console.log(`  Meta: R$ ${metaData.valor.toLocaleString('pt-BR')}`);
        
        const fatResp = await fetch('http://localhost:3000/api/faturamento-vendedor?vendedor=Rodrigo&mes=mar.-26');
        const fatData = await fatResp.json();
        console.log(`  Faturamento: R$ ${fatData.valor.toLocaleString('pt-BR')}`);
        
        const percentualAlcancado = ((fatData.valor / metaData.valor) * 100);
        console.log(`  Percentual alcançado: ${percentualAlcancado.toFixed(1)}%`);
        
        console.log('\n📊 JONATAS (mar.-26):');
        const metaJ = await fetch('http://localhost:3000/api/meta-vendedor?vendedor=Jonatas&mes=mar.-26');
        const metaJData = await metaJ.json();
        console.log(`  Meta: R$ ${metaJData.valor.toLocaleString('pt-BR')}`);
        
        const fatJ = await fetch('http://localhost:3000/api/faturamento-vendedor?vendedor=Jonatas&mes=mar.-26');
        const fatJData = await fatJ.json();
        console.log(`  Faturamento: R$ ${fatJData.valor.toLocaleString('pt-BR')}`);
        
        const percentualJonatas = ((fatJData.valor / metaJData.valor) * 100);
        console.log(`  Percentual alcançado: ${percentualJonatas.toFixed(1)}%`);
        
        console.log('\n📊 ROD ROMANO (mar.-26):');
        const metaR = await fetch('http://localhost:3000/api/meta-vendedor?vendedor=Rod%20Romano&mes=mar.-26');
        const metaRData = await metaR.json();
        console.log(`  Meta: R$ ${metaRData.valor.toLocaleString('pt-BR')}`);
        
        const fatR = await fetch('http://localhost:3000/api/faturamento-vendedor?vendedor=Rod%20Romano&mes=mar.-26');
        const fatRData = await fatR.json();
        console.log(`  Faturamento: R$ ${fatRData.valor.toLocaleString('pt-BR')}`);
        
        if (fatRData.valor !== 0) {
            const percentualRod = ((fatRData.valor / metaRData.valor) * 100);
            console.log(`  Percentual alcançado: ${percentualRod.toFixed(1)}%`);
        } else {
            console.log(`  Percentual alcançado: 0% (sem dados de faturamento)`);
        }
        
    } catch (error) {
        console.error('❌ Erro:', error.message);
    }
}

testarEndpoints();
