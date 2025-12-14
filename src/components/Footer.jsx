import React from 'react';
import { Activity } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-400 py-8 border-t border-gray-800">
            <div className="container mx-auto px-4 text-center">
                <div className="flex justify-center items-center gap-2 mb-4 text-white">
                    <Activity className="h-5 w-5 text-pink-500" />
                    <span className="font-bold text-lg">CancerSupport</span>
                </div>
                <p className="text-sm mb-2">
                    &copy; {new Date().getFullYear()} Cancer Awareness & Support. All rights reserved.
                </p>
                <p className="text-xs text-gray-600">
                    This is an informational project. For medical advice, please consult a professional.
                </p>
            </div>
        </footer>
    );
};

export default Footer;