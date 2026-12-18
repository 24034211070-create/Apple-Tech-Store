import { useState } from "react";

const products = [
    "iPhone 16",
    "iPhone 16 Pro",
    "iPhone 16 Pro Max",
    "Samsung Galaxy S25",
    "OnePlus 13",
    "MacBook Air M4",
    "MacBook Pro M4",
    "Dell XPS 14",
    "HP Spectre x360",
    "Lenovo ThinkPad",
    "iPad Pro",
    "iPad Air",
    "AirPods Pro",
    "Sony WH-1000XM5",
    "Apple Watch Series 10",
    "Samsung Galaxy Watch",
    "Sony Bravia TV",
    "LG OLED TV",
    "Canon Camera",
    "Nikon Camera",
    "PlayStation 5",
    "Xbox Series X",
];

const platforms = {
    Amazon: (query) =>
        `https://www.amazon.in/s?k=${encodeURIComponent(query)}`,

    Flipkart: (query) =>
        `https://www.flipkart.com/search?q=${encodeURIComponent(query)}`,

    Croma: (query) =>
        `https://www.croma.com/searchB?q=${encodeURIComponent(query)}`,

    "Reliance Digital": (query) =>
        `https://www.reliancedigital.in/search?q=${encodeURIComponent(query)}`,
};

function Search() {
    const [search, setSearch] = useState("");
    const [showSuggestions, setShowSuggestions] = useState(false);

    const filteredProducts = products.filter((product) =>
        product.toLowerCase().includes(search.toLowerCase())
    );

    const handleSearch = (product = search) => {
        if (!product.trim()) return;

        setSearch(product);
        setShowSuggestions(false);
    };

    const openShoppingSite = (platform) => {
        if (!search.trim()) return;

        const url = platforms[platform](search.trim());

        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <section className="w-full px-4 py-12">

            <div className="max-w-2xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-6">
                    <p className="text-sm text-gray-500 mb-2">
                        ELECTRONICS SEARCH
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold">
                        Find Your Device
                    </h2>
                </div>

                {/* Search Box */}
                <div className="relative">
        
                    <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full p-2 shadow-lg">

                        {/* Search Icon */}
                        <span className="text-gray-400 pl-3 text-lg">
                           
                        </span>

                       

                    </div>

                    {/* Suggestions */}
                    {showSuggestions && search.trim() && (
                        <div className="absolute z-50 left-0 right-0 mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">

                            {filteredProducts.length > 0 ? (
                                <>
                                    <div className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase">
                                        Electronics
                                    </div>

                                    {filteredProducts.slice(0, 6).map((product) => (
                                        <button
                                            key={product}
                                            onClick={() => handleSearch(product)}
                                            className="w-full text-left px-5 py-3 hover:bg-gray-100 transition"
                                        >
                                            🔍 {product}
                                        </button>
                                    ))}
                                </>
                            ) : (
                                <div className="px-5 py-5 text-gray-500">
                                    No electronic product found.
                                </div>
                            )}

                        </div>
                    )}

                </div>

                {/* Shopping Platforms */}
                {!showSuggestions && search.trim() && (
                    <div className="mt-8">

                              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

                                
                        </div>

                    </div>
                )}

            </div>

        </section>
    );
}

export default Search;