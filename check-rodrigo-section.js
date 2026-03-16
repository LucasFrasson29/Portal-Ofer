const fetch = require('node-fetch');
require('dotenv').config();

const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
const apiKey = process.env.GOOGLE_SHEETS_API_KEY;

// Buscar toda a Rodrigo seção (começando linha 52)
const rangeRodrigo = "'Faturamento'!E52:F95";

const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(rangeRodrigo)}?key=${apiKey}`;

fetch(url)
    .then(r => r.json())
    .then(data => {
        if (data.values && data.values.length > 0) {
            console.log('📊 SEÇÃO RODRIGO (E52:F95):\n');
            console.log('Primeiras 10 linhas:');
            data.values.slice(0, 10).forEach((linha, idx) => {
                console.log(`  [${idx}] ${linha.join(' | ')}`);
            });
            console.log('\nÚltimas 5 linhas:');
            data.values.slice(-5).forEach((linha, idx) => {
                console.log(`  [${data.values.length - 5 + idx}] ${linha.join(' | ')}`);
            });
        }
    })
    .catch(e => console.error('❌ Erro:', e.message));
