const fetch = require('node-fetch');
require('dotenv').config();

const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
const range = "'Metas 2026'!A27:G40";

const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;

fetch(url)
    .then(r => r.json())
    .then(data => {
        if (data.values && data.values.length > 0) {
            console.log('📊 CABEÇALHO (linha 1):');
            console.log(data.values[0]);
            console.log('\n📋 ÍNDICES:');
            data.values[0].forEach((col, idx) => {
                console.log(`  [${idx}] = "${col}"`);
            });
            console.log('\n🔍 LINHA DE MARÇO (linha 3):');
            console.log(data.values[2]);
            console.log('\n📍 VALORES DE MARÇO:');
            data.values[2].forEach((val, idx) => {
                console.log(`  [${idx}] = "${val}"`);
            });
        }
    })
    .catch(e => console.error('❌ Erro:', e.message));
