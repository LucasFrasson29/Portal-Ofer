/**
 * Script para descobrir o nome da aba com gid=124317308
 */

require('dotenv').config();
const fetch = require('node-fetch');

const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
const apiKey = process.env.GOOGLE_SHEETS_API_KEY;

async function descobrirAbas() {
    try {
        console.log('🔍 Descobrindo abas do spreadsheet...\n');
        
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?key=${apiKey}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.sheets) {
            console.log('✅ Abas encontradas:\n');
            data.sheets.forEach((sheet, index) => {
                console.log(`${index + 1}. Nome: "${sheet.properties.title}"`);
                console.log(`   gid: ${sheet.properties.sheetId}`);
                console.log(`   Índice: ${sheet.properties.index}`);
                console.log('');
            });
        } else {
            console.log('❌ Nenhuma aba encontrada');
        }
    } catch (error) {
        console.error('❌ Erro:', error.message);
    }
}

descobrirAbas();
