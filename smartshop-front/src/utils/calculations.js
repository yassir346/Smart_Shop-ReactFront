export const TVA_Rate = 0.20;

export const formatPrice = (price) => {
    return Number(price).toFixed(2);
}

export const calculateTotals = (items, promodiscount = 0) => {
    const subTotalHT = items.reduce((sum, item) => sum + (item.prixUnitaire * item.quantite), 0);
    const amountAfterPromo = subTotalHT * (1 - promoDiscount / 100);
    const tvaAmount = amountAfterPromo * TVA_RATE;
    const totalTTC = amountAfterPromo + tvaAmount;

    return {
        subTotalHT,
        tvaAmount,
        totalTTC
    };
}

export const validatePromoCode = (code) => {
    return /^PROMO-\d{4}$/.test(code);
};
