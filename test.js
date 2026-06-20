// =============================================
// TEST DE L'API 718DIGITAL
// =============================================

require('dotenv').config();

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3000';

async function testEndpoint() {
    console.log('🧪 Test de /test...');
    try {
        const response = await fetch(`${BASE_URL}/test`);
        const data = await response.json();
        console.log('✅ Réponse:', JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('❌ Erreur:', error.message);
    }
}

testEndpoint();
