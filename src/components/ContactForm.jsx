import React, { useState } from 'react';
import { Heart, Send, Activity } from 'lucide-react';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle | submitting | success

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');

        // Simulate API call
        setTimeout(() => {
            console.log("Form Data Submitted:", formData);

            // Reset form
            setFormData({ name: '', email: '', message: '' });
            setStatus('success');

            // Reset status after a few seconds
            setTimeout(() => setStatus('idle'), 3000);
        }, 1000);
    };

    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">

                    {/* Text Side */}
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-6">Get In Touch</h2>
                        <p className="text-gray-600 mb-8 text-lg">
                            Whether you want to volunteer, share your story, or just need someone to talk to, we are here to listen.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-center p-4 bg-teal-50 rounded-lg">
                                <Heart className="text-pink-500 h-6 w-6 mr-4" />
                                <span className="text-gray-700">Support Available 24/7</span>
                            </div>
                            <div className="flex items-center p-4 bg-teal-50 rounded-lg">
                                <Activity className="text-pink-500 h-6 w-6 mr-4" />
                                <span className="text-gray-700">Free Awareness Workshops</span>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="bg-white rounded-xl shadow-2xl p-8 border border-gray-100">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                                    placeholder="Jane Doe"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                                    placeholder="jane@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all resize-none"
                                    placeholder="How can we help?"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'submitting'}
                                className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-all hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {status === 'submitting' ? (
                                    'Sending...'
                                ) : status === 'success' ? (
                                    'Message Sent!'
                                ) : (
                                    <>
                                        Send Message <Send className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;