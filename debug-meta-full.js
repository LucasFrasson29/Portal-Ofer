const fetch = require('node-fetch');
require('dotenv').config();

const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
const range = "'Metas 2026'!F27:G40";

const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;

fetch(url)
    .then(r => r.json())
    .then(data => {
        if (data.values && data.values.length > 0) {
            console.log('📊 TODAS AS LINHAS (A25:G40):');
            data.values.forEach((linha, idx) => {
                console.log(`\nLinha ${idx}: ${linha[0] || '(empty)'}`);
                linha.forEach((val, col) => {
                    console.log(`  [${col}] = "${val}"`);
                });
            });
        }
    })
    .catch(e => console.error('❌ Erro:', e.message));
