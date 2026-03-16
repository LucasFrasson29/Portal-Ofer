const fetch = require('node-fetch');
require('dotenv').config();

const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
const apiKey = process.env.GOOGLE_SHEETS_API_KEY;

const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?key=${apiKey}`;

fetch(url)
    .then(r => r.json())
    .then(data => {
        console.log('📋 SHEETS ENCONTRADAS:\n');
        data.sheets.forEach(sheet => {
            console.log(`📄 ${sheet.properties.title}`);
            console.log(`   ID (gid): ${sheet.properties.sheetId}`);
            console.log();
        });
    })
    .catch(e => console.error('❌ Erro:', e.message));
