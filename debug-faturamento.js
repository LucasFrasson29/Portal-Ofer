const fetch = require('node-fetch');
require('dotenv').config();

const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
const range = "'Faturamento'!E1:F95";  // Sheet Faturamento, coluna E-F

const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;

fetch(url)
    .then(r => r.json())
    .then(data => {
        if (data.values && data.values.length > 0) {
            console.log('📊 ESTRUTURA E1:F95 (Sheet Faturamento):\n');
            console.log('Primeiras 20 linhas:');
            data.values.slice(0, 20).forEach((linha, idx) => {
                console.log(`  Linha ${idx}: [${linha.join(' | ')}]`);
            });
            console.log('\n... até linha 95\n');
            console.log(`Total de linhas: ${data.values.length}`);
        }
    })
    .catch(e => console.error('❌ Erro:', e.message));
