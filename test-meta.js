const fetch = require('node-fetch');

const spreadsheetId = '1RUreTe_fdi2ng1ZFXsRZiPZH-EbGRjciEXa-0gM80Cs';
const apiKey = 'AIzaSyBy_WdV8lUNQg4Jf0WLZQm1ecjsjMPQIR8';

// Buscar dados da aba correta (gid=1136418008) - intervalo A27:G40
const sheetName = 'Meta';  // ou o nome da aba
const range = 'A27:G40';
const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;

console.log('🔍 Buscando dados da aba Meta (A27:G40)...\n');

fetch(url)
  .then(r => r.json())
  .then(d => {
    console.log(JSON.stringify(d, null, 2));
    
    if (d.values && d.values.length > 0) {
      console.log('\n✅ Dados encontrados!');
      console.log(`\nEstrututa:`);
      d.values.forEach((row, idx) => {
        console.log(`Linha ${idx + 1}: ${row.join(' | ')}`);
      });
    }
  })
  .catch(e => console.error('❌ Erro:', e.message));
