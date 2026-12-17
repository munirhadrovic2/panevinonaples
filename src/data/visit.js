// Where and when: the one place the address, phone, hours and map links are written.
// The footer, the location page and the data search engines read (src/lib/seo.js) all use it,
// so they cannot disagree. (17 Dec 2026: the footer said 9:30 PM while Google said 9:00 PM.)

export const PHONE_DISPLAY = "(239) 514-8655";
export const PHONE_HREF = "tel:2395148655";
export const PHONE_INTERNATIONAL = "+1-239-514-8655";

export const ADDRESS = {
    street: "8853 Tamiami Trail N",
    city: "Naples",
    state: "FL",
    zip: "34108",
    country: "US",
};
export const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.city}, ${ADDRESS.state} ${ADDRESS.zip}`;

// The pin of the restaurant's Google Business Profile (read from the profile 17 Dec 2026).
export const GEO = { latitude: 26.2496758, longitude: -81.8028291 };

// Open every day, dinner only. 24-hour times for search engines, the label for people.
export const OPENS = "17:00";
export const CLOSES = "21:00";
export const HOURS_LABEL = "5:00 PM - 9:00 PM";
export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const DIRECTIONS_URL =
    "https://www.google.com/maps/dir/?api=1&destination=Panevino+Ristorante+Naples,8853+Tamiami+Trail+N,Naples,FL+34108";
export const MAP_LISTING_URL = "https://maps.google.com/?cid=17519805545719840168";
export const MAP_EMBED_URL =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3525.1615945099924!2d-81.8090155881942!3d26.232610877115057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88db1eec86ed5663%3A0xf322da51e68cbda8!2sPanevino%20Ristorante%20Naples!5e0!3m2!1sen!2sus!4v1713993029483!5m2!1sen!2sus";

// The shopping plaza the restaurant is in. Checked 17 Dec 2026: Google Maps lists the restaurant as
// "Located in: The Marketplace at Pelican Bay", and Publix names its store next door the same way.
export const PLAZA = "The Marketplace at Pelican Bay";
