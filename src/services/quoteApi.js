/**
 * Purpose: Isolated logic for fetching data.
 * Keeps the UI components clean.
 */
const QuoteService = {
    fetchQuote: async () => {
        try {

            const url = import.meta.env.VITE_API_URL;
            // Using dummyjson as it's more reliable than quotable.io currently
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            return {
                content: data.quote,
                author: data.author
            };
        } catch (error) {
            console.error("API Fetch Error:", error);
            // Fallback data to ensure UI never breaks
            return {
                content: "Hope is the thing with feathers that perches in the soul - and sings the tune without the words - and never stops at all.",
                author: "Emily Dickinson"
            };
        }
    }
};

export default QuoteService;