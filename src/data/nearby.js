// Driving distances from the restaurant, from open map data (17 Dec 2026), rounded.
// Three places a group (six in the last), so every row of cards is full on the location page.
export const NEARBY = [
    {
        title: "Neighborhoods",
        places: [
            { name: "Naples Park", distance: "Under 2 miles" },
            { name: "Pelican Bay", distance: "Under 3 miles" },
            { name: "Park Shore", distance: "About 4 miles" },
        ],
    },
    {
        title: "Beaches and parks",
        places: [
            { name: "Vanderbilt Beach", distance: "Under 2 miles" },
            { name: "Clam Pass Park", distance: "About 3 miles" },
            { name: "Delnor-Wiggins Pass State Park", distance: "About 4 miles" },
        ],
    },
    {
        title: "Shopping and the arts",
        places: [
            { name: "Mercato", distance: "About half a mile" },
            { name: "Waterside Shops", distance: "About 3 miles" },
            { name: "Artis—Naples and The Baker Museum", distance: "About 3 miles" },
        ],
    },
    {
        title: "Hotels and resorts",
        places: [
            { name: "The Ritz-Carlton, Naples", distance: "Under 2 miles" },
            { name: "LaPlaya Beach & Golf Resort", distance: "About 2 miles" },
            { name: "Naples Grande Beach Resort", distance: "About 3.5 miles" },
        ],
    },
    {
        title: "Farther away",
        places: [
            { name: "Fifth Avenue South and Old Naples", distance: "About 8 miles" },
            { name: "Bonita Springs", distance: "About 8 miles" },
            { name: "Estero", distance: "About 14 miles" },
            { name: "Marco Island", distance: "About 25 miles" },
            { name: "Cape Coral", distance: "About 27 miles" },
            { name: "Fort Myers", distance: "About 29 miles" },
        ],
    },
];

// The hotels and resorts alone, for pages that name them in a sentence
export const HOTELS = NEARBY.find((group) => group.title === "Hotels and resorts").places;
