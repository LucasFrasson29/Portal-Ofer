const fetch = require('node-fetch');

const spreadsheetId = '1RUreTe_fdi2ng1ZFXsRZiPZH-EbGRjciEXa-0gM80Cs';
const apiKey = 'AIzaSyBy_WdV8lUNQg4Jf0WLZQm1ecjsjMPQIR8';

console.log('📋 Listando todas as abas...\n');

const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?key=${apiKey}`;

fetch(url)
  .then(r => r.json())
  .then(data => {
    if (data.sheets && data.sheets.length > 0) {
      console.log('✅ Abas encontradas:\n');
      data.sheets.forEach(sheet => {
        const props = sheet.properties;
        console.log(`  • ${props.title}`);
        console.log(`    - ID: ${props.sheetId}`);
        console.log(`    - Índice: ${props.index}`);
        if (props.sheetId === 1136418008) {
          console.log(`    ⭐ ESTA É A ABA PROCURADA!`);
        }
        console.log('');
      });
    } else {
      console.log('Nenhuma aba encontrada');
    }
  })
  .catch(e => console.error('❌ Erro:', e.message));
