const fetch = require('node-fetch');
require('dotenv').config();

const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
const apiKey = process.env.GOOGLE_SHEETS_API_KEY;
const range = "'Faturamento'!A1:AZ95";  // Procurar em todo o range até coluna AZ

const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}?key=${apiKey}`;

fetch(url)
    .then(r => r.json())
    .then(data => {
        if (data.values && data.values.length > 0) {
            console.log('🔍 PROCURANDO VENDEDORES POR TODA A SHEET:\n');
            
            for (let rowIdx = 0; rowIdx < data.values.length; rowIdx++) {
                const linha = data.values[rowIdx];
                for (let colIdx = 0; colIdx < linha.length; colIdx++) {
                    const cell = (linha[colIdx] || '').trim();
                    const col = String.fromCharCode(65 + colIdx);
                    
                    if (['Rod', 'Rodrigo', 'Jonatas', 'João'].some(v => cell === v)) {
                        console.log(`  Linha ${rowIdx}, Coluna ${col}(${colIdx}): "${cell}"`);
                    }
                }
            }
        }
    })
    .catch(e => console.error('❌ Erro:', e.message));
