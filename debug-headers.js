const fetch = require('node-fetch');
require('dotenv').config();

const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
const range = "'Faturamento'!A1:Z2";  // Verificar apenas as 2 primeiras linhas com todos os vendedores

const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;

fetch(url)
    .then(r => r.json())
    .then(data => {
        if (data.values && data.values.length > 0) {
            console.log('📊 PRIMEIRO CABEÇALHO (A1:Z1):\n');
            const linha0 = data.values[0] || [];
            linha0.forEach((v, i) => {
                if (v && v.trim()) {
                    console.log(`  [Col ${i}] = "${v.trim()}"`);
                }
            });
            console.log('\n📊 SEGUNDO CABEÇALHO (A2:Z2):\n');
            const linha1 = data.values[1] || [];
            linha1.forEach((v, i) => {
                if (v && v.trim()) {
                    console.log(`  [Col ${i}] = "${v.trim()}"`);
                }
            });
        }
    })
    .catch(e => console.error('❌ Erro:', e.message));
