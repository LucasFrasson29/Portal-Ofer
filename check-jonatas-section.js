const fetch = require('node-fetch');
require('dotenv').config();

const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
const apiKey = process.env.GOOGLE_SHEETS_API_KEY;

// Buscar seção Jonatas (começando linha 78)
const rangeJonatas = "'Faturamento'!E78:F95";

const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(rangeJonatas)}?key=${apiKey}`;

fetch(url)
    .then(r => r.json())
    .then(data => {
        if (data.values && data.values.length > 0) {
            console.log('📊 SEÇÃO JONATAS (E78:F95):\n');
            console.log('Todas as linhas:');
            data.values.forEach((linha, idx) => {
                console.log(`  [${idx}] ${linha.join(' | ')}`);
            });
        }
    })
    .catch(e => console.error('❌ Erro:', e.message));
