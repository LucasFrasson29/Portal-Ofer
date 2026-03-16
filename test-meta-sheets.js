const fetch = require('node-fetch');

const spreadsheetId = '1RUreTe_fdi2ng1ZFXsRZiPZH-EbGRjciEXa-0gM80Cs';
const apiKey = 'AIzaSyBy_WdV8lUNQg4Jf0WLZQm1ecjsjMPQIR8';

// Tentar várias abas possíveis
const sheets = ['Meta', 'META', 'meta', 'Metas', 'Meta Vendedor'];

async function testSheets() {
  for (const sheet of sheets) {
    console.log(`\n📋 Tentando aba: "${sheet}"`);
    
    const range = `'${sheet}'!A27:G40`;
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.values && data.values.length > 0) {
        console.log(`✅ Encontrado dados na aba "${sheet}"!`);
        console.log('\nPrimeiras 5 linhas:');
        data.values.slice(0, 5).forEach((row, idx) => {
          console.log(`  Linha ${idx + 1}: ${row.join(' | ')}`);
        });
        break;
      } else if (data.error) {
        console.log(`❌ Erro: ${data.error.message}`);
      } else {
        console.log(`⚠️ Sem dados`);
      }
    } catch (e) {
      console.error(`❌ Erro: ${e.message}`);
    }
  }
}

testSheets();
