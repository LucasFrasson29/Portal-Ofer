const fetch = require('node-fetch');

const id = '1RUreTe_fdi2ng1ZFXsRZiPZH-EbGRjciEXa-0gM80Cs';
const key = 'AIzaSyBy_WdV8lUNQg4Jf0WLZQm1ecjsjMPQIR8';
const url = `https://sheets.googleapis.com/v4/spreadsheets/${id}/values/E109:F152?key=${key}`;

console.log('🔗 URL:', url.substring(0, 100) + '...');
console.log('Fazendo requisição...\n');

fetch(url)
  .then(r => r.json())
  .then(d => {
    console.log(JSON.stringify(d, null, 2));
    
    if (d.values && d.values.length > 0) {
      console.log('\n✅ Dados recebidos!');
      console.log(`Total de linhas: ${d.values.length}`);
      
      // Última linha
      for (let i = d.values.length - 1; i >= 0; i--) {
        if (d.values[i] && d.values[i][0] && d.values[i][1]) {
          console.log(`\nÚltima linha válida:`);
          console.log(`  Mês: ${d.values[i][0]}`);
          console.log(`  Valor: ${d.values[i][1]}`);
          break;
        }
      }
    } else {
      console.log('\n⚠️ Nenhum dado encontrado!');
    }
  })
  .catch(e => console.error('❌ Erro:', e.message));
