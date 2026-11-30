const formatData = (donnees) => {
    return {
        id: donnees.code_site,
        adresse: donnees.adresse,
        type: donnees.type,
        operateur: donnees.operateur,
        arrondissements: donnees.ardt
    }
}
export {
    formatData
}