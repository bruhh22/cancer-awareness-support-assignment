import React, { useState } from 'react';
import { Menu, X, Activity } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-teal-700 text-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo / Brand */}
                    <div className="flex items-center gap-2 font-bold text-xl tracking-wide">
                        <Activity className="h-6 w-6 text-pink-300" />
                        <span>CancerSupport</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <a href="#home" className="hover:text-pink-200 transition-colors px-3 py-2 rounded-md text-sm font-medium">Home</a>
                            <a href="#quotes" className="hover:text-pink-200 transition-colors px-3 py-2 rounded-md text-sm font-medium">Quotes</a>
                            <a href="#contact" className="bg-pink-600 hover:bg-pink-700 transition-colors px-4 py-2 rounded-md text-sm font-medium">Contact Us</a>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md hover:bg-teal-600 focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-teal-800">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <a href="#home" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-teal-600">Home</a>
                        <a href="#quotes" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-teal-600">Quotes</a>
                        <a href="#contact" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-teal-600">Contact</a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;