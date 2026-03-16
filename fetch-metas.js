const fetch = require('node-fetch');

const spreadsheetId = '1RUreTe_fdi2ng1ZFXsRZiPZH-EbGRjciEXa-0gM80Cs';
const apiKey = 'AIzaSyBy_WdV8lUNQg4Jf0WLZQm1ecjsjMPQIR8';

// Buscar dados de Metas 2026 - A27:G40
const range = "'Metas 2026'!A27:G40";
const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;

console.log('🔍 Buscando dados de Metas 2026 (A27:G40)...\n');

fetch(url)
  .then(r => r.json())
  .then(d => {
    if (d.values && d.values.length > 0) {
      console.log('✅ Dados encontrados!\n');
      console.log('Cabeçalho (suposto):');
      console.log(`  ${d.values[0].join(' | ')}\n`);
      
      console.log('Dados (primeiras 10 linhas):');
      d.values.slice(1, 11).forEach((row, idx) => {
        console.log(`  Linha ${idx + 1}: ${row.join(' | ')}`);
      });
      
      console.log('\n📊 Estrutura esperada:');
      console.log('  Coluna A: Mês?');
      console.log('  Coluna B: Vendedor?');
      console.log('  Coluna C ou D-G: Valores de Meta?');
    } else {
      console.log('⚠️ Sem dados encontrados');
      console.log(JSON.stringify(d, null, 2));
    }
  })
  .catch(e => console.error('❌ Erro:', e.message));
