// The registration categories offered on the form, plus the fee maths derived
// from them. Shared by the registration form / ticket cards (to render the
// dropdown and the running total) and by the server (to label the category and
// price the invoice), so the two can't drift apart. Not a *.server.js file — it
// must reach the browser too.
//
// The server deliberately re-derives the label and the total from the submitted
// `category` value rather than trusting the hidden fields the form posts: those
// hidden fields mirror React state that can be out of sync with the <select>
// (e.g. a ?price= deep link, or a browser restoring form values on reload),
// which used to write an empty category to the spreadsheet and a blank total to
// the invoice while the database recorded the right one.

export const categories = [
    {
        label: "Regular",
        subtext: "Full Conference Package",
        price: "300€",
        earlybird: "250/300€",
        value: 300,
    },
    {
        label: "Regular",
        subtext: "Without Paper Publication",
        price: "200€",
        earlybird: "250/300€",
        value: 200,
    },
    {
        label: "Young Professional",
        subtext: "Full Conference Package",
        price: "200€",
        earlybird: "175/200€",
        value: 202,
    },
    {
        label: "Student",
        subtext: " ",
        price: "50€",
        earlybird: "50€",
        value: 50,
    },
    {
        label: "Accompanying person / Visitor",
        price: "200€",
        earlybird: "175/200€",
        value: 201,
    },
    {
        label: "Online",
        subtext: "",
        price: "0€",
        earlybird: "175/200€",
        value: 1,
    },
    {
        label: "Online",
        subtext: "With Paper Publication",
        price: "100€",
        earlybird: "175/200€",
        value: 100,
    },
];

// Surcharge for the optional printed copy of the book, and the euro -> UAH rate
// used when the registrant opts to pay in hryvnia.
export const BOOK_PRICE = 100;
export const UAH_RATE = 51.3;

export function findCategory(value) {
    return categories.find((c) => String(c.value) === String(value)) || null;
}

export function isValidCategory(value) {
    return findCategory(value) !== null;
}

// "Young Professional - Full Conference Package" — the human-readable form used
// in the spreadsheet and the confirmation email.
export function categoryLabel(value) {
    const category = findCategory(value);
    if (!category) return "";
    const subtext = (category.subtext || "").trim();
    return subtext ? `${category.label} - ${subtext}` : category.label;
}

// Base fee in euro. Most category values happen to equal their price, but the
// accompanying person (201) and young professional (202) values don't, so read
// it off `price` instead.
export function categoryFee(value) {
    const category = findCategory(value);
    if (!category) return 0;
    const fee = parseFloat(category.price);
    return isNaN(fee) ? 0 : fee;
}

// What the registrant owes, in the currency they chose. `category` is the raw
// value posted by the form's <select name="category">.
export function calculateTotal({ category, book = false, currency = "euro" }) {
    const fee = categoryFee(category) + (book ? BOOK_PRICE : 0);
    const total = currency === "uah" ? fee * UAH_RATE : fee;
    return Math.round(total * 100) / 100;
}