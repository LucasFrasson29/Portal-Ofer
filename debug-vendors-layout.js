const fetch = require('node-fetch');
require('dotenv').config();

const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
const range = "'Faturamento'!E1:N5";  // Ver linhas 1-5 de colunas E até N

const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;

fetch(url)
    .then(r => r.json())
    .then(data => {
        if (data.values && data.values.length > 0) {
            console.log('📊 ESTRUTURA E1:N5:\n');
            data.values.forEach((linha, idx) => {
                const cells = [];
                linha.forEach((v, colIdx) => {
                    cells.push(`[${String.fromCharCode(69+colIdx)}] "${v || ''}"`);
                });
                console.log(`Linha ${idx}: ${cells.join(' | ')}`);
            });
        }
    })
    .catch(e => console.error('❌ Erro:', e.message));
