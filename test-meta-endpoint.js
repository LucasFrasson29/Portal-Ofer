const fetch = require('node-fetch');

async function testarEndpoint() {
    try {
        const tests = [
            { vendedor: 'Jonatas', mes: 'mar.-26' },
            { vendedor: 'Rodrigo', mes: 'mar.-26' },
            { vendedor: 'Rod Romano', mes: 'mar.-26' }
        ];

        for (const test of tests) {
            const url = `http://localhost:3000/api/meta-vendedor?vendedor=${encodeURIComponent(test.vendedor)}&mes=${test.mes}`;
            const resp = await fetch(url);
            const data = await resp.json();
            console.log(`\n${test.vendedor} (${test.mes}):`);
            console.log(JSON.stringify(data, null, 2));
        }
    } catch (e) {
        console.error('Erro:', e.message);
    }
}

testarEndpoint();
