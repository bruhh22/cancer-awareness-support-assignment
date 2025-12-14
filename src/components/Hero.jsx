import React from 'react';

const Hero = () => {
    return (
        <section id="home" className="relative h-[500px] w-full bg-gray-900">
            {/* Background Image */}
            <img
                src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=2664&auto=format&fit=crop"
                alt="Support and Care"
                className="w-full h-full object-cover opacity-60"
            />

            {/* Overlay Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <div className="max-w-3xl animate-fade-in-up">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
                        Standing Together <span className="text-pink-400">Against Cancer</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto drop-shadow-md">
                        You are never alone in this journey. We provide awareness, emotional support, and a community that cares.
                    </p>
                    <a
                        href="#contact"
                        className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg"
                    >
                        Get Involved
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;