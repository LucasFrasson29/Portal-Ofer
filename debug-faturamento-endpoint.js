const fetch = require('node-fetch');

async function debugFaturamento() {
    try {
        const resp = await fetch('http://localhost:3000/api/faturamento-vendedor?vendedor=Rodrigo&mes=mar.-26');
        const data = await resp.json();
        console.log('Resposta completa:');
        console.log(JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('Erro:', error.message);
    }
}

debugFaturamento();
