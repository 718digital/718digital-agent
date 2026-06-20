// =============================================
// CONSTANTES GLOBALES - 718DIGITAL
// =============================================

module.exports = {
    AGENCY_NAME: '718Digital',
    COUNTRY: "Côte d'Ivoire",
    CURRENCY: 'FCFA',
    TVA_RATE: 18,
    BRANCHES: [
        '718Digi-Concept',
        '718Digitalisation',
        '718Digi-Print',
        '718Shop'
    ],
    SUB_BRANDS: ['718Évènt'],
    DEFAULT_TEMPLATES: {
        logo: process.env.CANVA_TEMPLATE_LOGO || 'DAFxxxxx',
        flyer: process.env.CANVA_TEMPLATE_FLYER || 'DAFyyyyy',
        post: process.env.CANVA_TEMPLATE_POST || 'DAFzzzzz'
    }
};
