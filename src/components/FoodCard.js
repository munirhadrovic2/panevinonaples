"use client";

import Image from "next/image";

// A name may break after a slash (POLLO/EGGPLANT PARMIGIANA) or after an apostrophe
// (COZZE ALL'ARRABBIATA), so the long word after it moves to the next line whole.
// Below 1024 px the name is 18 px and the photo smaller (96 px on a phone, 112 px with two cards side
// by side on a tablet): beside the photo and the price, the menu's longest word (SCARPARIELLO) then
// stays whole down to a 360 px screen.
const titleParts = (title) =>
    title.split(/(?<=[/'])/).map((part, index) => (
        <span key={index}>
            {index > 0 && <wbr />}
            {part}
        </span>
    ));

export default function FoodCard({ item, onClick }) {
    return (
        <div
            className={`bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border ${item.image ? "cursor-pointer" : ""}`}
            onClick={() => onClick(item.image)}
        >
            <div className="flex items-stretch">
                {item.image && (
                    <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 relative flex-shrink-0">
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="128px"
                            className="object-cover"
                        />
                    </div>
                )}
                {/* min-w-0: the text may shrink to the card, so a long name wraps instead of pushing the price out of it */}
                <div className="flex flex-col justify-center p-4 w-full min-w-0">
                    <div className="flex justify-between items-start gap-2 mb-2">
                        <h3 className="min-w-0 break-words text-lg lg:text-xl font-normal text-gray-800">
                            {titleParts(item.title)}
                        </h3>
                        <span className="text-lg font-semibold text-primary whitespace-nowrap">
                            {item.price}
                        </span>
                    </div>
                    <p className="text-gray-600 text-base leading-relaxed">
                        {item.description}
                    </p>
                </div>
            </div>
        </div>
    );
}
