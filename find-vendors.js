const fetch = require('node-fetch');
require('dotenv').config();

const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
const range = "'Faturamento'!A1:Z1";  // Procurar em toda a primeira linha

const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;

fetch(url)
    .then(r => r.json())
    .then(data => {
        if (data.values && data.values.length > 0) {
            const linha = data.values[0];
            console.log('🔍 PROCURANDO VENDEDORES EM A1:Z1:\n');
            
            linha.forEach((cell, idx) => {
                const col = String.fromCharCode(65 + idx);
                const val = (cell || '').trim();
                if (val && ['Rod', 'Rodrigo', 'Jonatas', 'João'].some(v => val.includes(v))) {
					console.log(`  Coluna ${col} (${idx}): "${val}"`);
                }
            });
        }
    })
    .catch(e => console.error('❌ Erro:', e.message));
