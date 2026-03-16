/**
 * Script de teste para filtros de período
 */

const BASE_URL = 'http://localhost:3000';

async function testPeriodFilters() {
    console.log('╔════════════════════════════════════════════╗');
    console.log('║  TESTE DOS FILTROS DE PERÍODO             ║');
    console.log('╚════════════════════════════════════════════╝\n');
    
    try {
        // Buscar todos os dados primeiro
        console.log('📊 Buscando todos os dados...');
        const response = await fetch(`${BASE_URL}/api/faturamento-historico`);
        const data = await response.json();
        
        console.log(`✅ Total de registros: ${data.count}`);
        console.log(`💰 Total geral: R$ ${data.total?.toLocaleString('pt-BR')}`);
        
        if (data.faturamentos && data.faturamentos.length > 0) {
            // Extrair meses únicos
            const meses = [...new Set(data.faturamentos.map(item => item.mesAno))];
            console.log(`\n📅 Meses únicos encontrados: ${meses.length}`);
            console.log(`   Primeiro: ${meses[0]}`);
            console.log(`   Último: ${meses[meses.length - 1]}`);
            
            // Filtrar para o último mês
            const ultimoMes = meses[meses.length - 1];
            const registrosMes = data.faturamentos.filter(item => item.mesAno === ultimoMes);
            const totalMes = registrosMes.reduce((sum, item) => sum + item.valorLiquido, 0);
            
            console.log(`\n🔍 Último mês: ${ultimoMes}`);
            console.log(`   📍 Registros: ${registrosMes.length}`);
            console.log(`   💰 Total: R$ ${totalMes.toLocaleString('pt-BR')}`);
            
            // Filtrar para últimos 30 dias
            const hoje = new Date();
            const data30DiasAtras = new Date();
            data30DiasAtras.setDate(hoje.getDate() - 30);
            
            const registros30Dias = data.faturamentos.filter(item => {
                const dataParts = item.data.split('/');
                const itemDate = new Date(dataParts[2], dataParts[1] - 1, dataParts[0]);
                return itemDate >= data30DiasAtras;
            });
            const total30Dias = registros30Dias.reduce((sum, item) => sum + item.valorLiquido, 0);
            
            console.log(`\n🔍 Últimos 30 dias`);
            console.log(`   📍 Registros: ${registros30Dias.length}`);
            console.log(`   💰 Total: R$ ${total30Dias.toLocaleString('pt-BR')}`);
            
            // Filtrar para últimos 90 dias
            const data90DiasAtras = new Date();
            data90DiasAtras.setDate(hoje.getDate() - 90);
            
            const registros90Dias = data.faturamentos.filter(item => {
                const dataParts = item.data.split('/');
                const itemDate = new Date(dataParts[2], dataParts[1] - 1, dataParts[0]);
                return itemDate >= data90DiasAtras;
            });
            const total90Dias = registros90Dias.reduce((sum, item) => sum + item.valorLiquido, 0);
            
            console.log(`\n🔍 Últimos 90 dias`);
            console.log(`   📍 Registros: ${registros90Dias.length}`);
            console.log(`   💰 Total: R$ ${total90Dias.toLocaleString('pt-BR')}`);
        }
        
        console.log('\n╔════════════════════════════════════════════╗');
        console.log('║  Teste concluído com sucesso!             ║');
        console.log('╚════════════════════════════════════════════╝\n');
        
    } catch (error) {
        console.error('❌ Erro:', error.message);
    }
}

testPeriodFilters();
