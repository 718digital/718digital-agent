// =============================================
// TEST DOLA AI
// =============================================

require('dotenv').config();

const DOLA_API_KEY = process.env.DOLA_API_KEY || '';
const DOLA_API_URL = process.env.DOLA_API_URL || 'https://ark.ap-southeast.bytepluses.com/api/v3';

async function testDola() {
    console.log('🧪 Test de Dola AI...');

    try {
        const response = await fetch(`${DOLA_API_URL}/chat/completions`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${DOLA_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'bytedance/dola-seed-2-0-lite',
                messages: [
                    { role: 'user', content: 'Dis bonjour à un client de 718Digital en français.' }
                ],
                max_tokens: 100
            })
        });

        const data = await response.json();
        console.log('✅ Réponse Dola:', data.choices[0].message.content);
    } catch (error) {
        console.error('❌ Erreur Dola:', error.message);
    }
}

testDola();
