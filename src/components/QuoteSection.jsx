import React, { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';
import QuoteService from '../services/quoteApi.js'; // Importing the service

const QuoteSection = () => {
    const [quote, setQuote] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch on mount
    useEffect(() => {
        const getQuote = async () => {
            setLoading(true);
            // Artificial delay to show loading state for demo purposes
            await new Promise(r => setTimeout(r, 800));
            const data = await QuoteService.fetchQuote();
            setQuote(data);
            setLoading(false);
        };

        getQuote();
    }, []);

    return (
        <section id="quotes" className="py-20 bg-teal-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-teal-900">Daily Inspiration</h2>
                    <div className="w-24 h-1 bg-pink-500 mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 relative overflow-hidden">
                        {/* Decorative Quote Icon */}
                        <Quote className="absolute top-4 left-4 text-teal-100 h-24 w-24 -z-0 transform -scale-x-100" />

                        <div className="relative z-10 text-center min-h-[160px] flex flex-col justify-center items-center">
                            {loading ? (
                                <div className="flex flex-col items-center animate-pulse">
                                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                                    <span className="mt-4 text-teal-600 text-sm">Finding inspiration...</span>
                                </div>
                            ) : (
                                <>
                                    <p className="text-xl md:text-2xl text-gray-700 font-serif italic leading-relaxed mb-6">
                                        "{quote?.content}"
                                    </p>
                                    <p className="text-pink-600 font-bold tracking-wider uppercase text-sm">
                                        — {quote?.author}
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default QuoteSection;