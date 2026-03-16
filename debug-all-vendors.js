const fetch = require('node-fetch');
require('dotenv').config();

const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
const range = "'Faturamento'!E1:M95";  // Expandir para ver todos os vendedores

const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;

fetch(url)
    .then(r => r.json())
    .then(data => {
        if (data.values && data.values.length > 0) {
            console.log('📊 CABEÇALHOS (E1:M95):\n');
            console.log('Linha 0:');
            console.log(data.values[0].map((v, i) => `[${i}] = "${v}"`).join('\n'));
            console.log('\nLinha 1 (headers):');
            console.log(data.values[1].map((v, i) => `[${i}] = "${v}"`).join('\n'));
            console.log('\nLinha 2+40 (Março-26 aproximado):');
            if (data.values[40]) {
                console.log(data.values[40].map((v, i) => `[${i}] = "${v}"`).join('\n'));
            }
        }
    })
    .catch(e => console.error('❌ Erro:', e.message));
