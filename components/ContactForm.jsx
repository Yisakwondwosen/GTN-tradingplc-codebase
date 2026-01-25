'use client'

import { useState } from 'react'

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        message: '',
    })

    // Track focused field for label animation
    const [focused, setFocused] = useState({
        name: false,
        email: false,
        company: false,
        message: false,
    })

    const handleFocus = (field) => {
        setFocused((prev) => ({ ...prev, [field]: true }))
    }

    const handleBlur = (field) => {
        // Keep focused true if there's content to keep label up
        if (!formData[field]) {
            setFocused((prev) => ({ ...prev, [field]: false }))
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // Handle form submission logic here
        console.log(formData)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            {/* Name Input */}
            <div className="relative border-b-2 border-gray-200 focus-within:border-gtn-accent transition-colors duration-300">
                <input
                    type="text"
                    name="name"
                    id="name"
                    className="w-full bg-transparent py-4 text-xl text-gtn-neutral-dark placeholder-transparent focus:outline-none"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => handleFocus('name')}
                    onBlur={() => handleBlur('name')}
                />
                <label
                    htmlFor="name"
                    className={`absolute left-0 pointer-events-none transition-all duration-300 ease-out ${focused.name || formData.name
                        ? '-top-4 text-xs font-bold text-gtn-accent tracking-widest uppercase'
                        : 'top-4 text-xl text-gray-500 font-light'
                        }`}
                >
                    Your Name
                </label>
            </div>

            {/* Email Input */}
            <div className="relative border-b-2 border-gray-200 focus-within:border-gtn-accent transition-colors duration-300">
                <input
                    type="email"
                    name="email"
                    id="email"
                    className="w-full bg-transparent py-4 text-xl text-gtn-neutral-dark placeholder-transparent focus:outline-none"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => handleFocus('email')}
                    onBlur={() => handleBlur('email')}
                />
                <label
                    htmlFor="email"
                    className={`absolute left-0 pointer-events-none transition-all duration-300 ease-out ${focused.email || formData.email
                        ? '-top-4 text-xs font-bold text-gtn-accent tracking-widest uppercase'
                        : 'top-4 text-xl text-gray-500 font-light'
                        }`}
                >
                    Email Address
                </label>
            </div>

            {/* Company Input */}
            <div className="relative border-b-2 border-gray-200 focus-within:border-gtn-accent transition-colors duration-300">
                <input
                    type="text"
                    name="company"
                    id="company"
                    className="w-full bg-transparent py-4 text-xl text-gtn-neutral-dark placeholder-transparent focus:outline-none"
                    value={formData.company}
                    onChange={handleChange}
                    onFocus={() => handleFocus('company')}
                    onBlur={() => handleBlur('company')}
                />
                <label
                    htmlFor="company"
                    className={`absolute left-0 pointer-events-none transition-all duration-300 ease-out ${focused.company || formData.company
                        ? '-top-4 text-xs font-bold text-gtn-accent tracking-widest uppercase'
                        : 'top-4 text-xl text-gray-500 font-light'
                        }`}
                >
                    Company (Optional)
                </label>
            </div>

            {/* Message Input */}
            <div className="relative border-b-2 border-gray-200 focus-within:border-gtn-accent transition-colors duration-300">
                <textarea
                    name="message"
                    id="message"
                    rows="4"
                    className="w-full bg-transparent py-4 text-xl text-gtn-neutral-dark placeholder-transparent focus:outline-none resize-none"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => handleFocus('message')}
                    onBlur={() => handleBlur('message')}
                ></textarea>
                <label
                    htmlFor="message"
                    className={`absolute left-0 pointer-events-none transition-all duration-300 ease-out ${focused.message || formData.message
                        ? '-top-4 text-xs font-bold text-gtn-accent tracking-widest uppercase'
                        : 'top-4 text-xl text-gray-500 font-light'
                        }`}
                >
                    How can we help?
                </label>
            </div>

            <div className="pt-8">
                <button
                    type="submit"
                    className="group relative w-full sm:w-auto bg-gtn-teal border-2 border-gtn-teal text-white px-10 py-5 text-lg font-bold font-heading overflow-hidden rounded-none rounded-tl-2xl transition-all duration-300 hover:shadow-xl hover:bg-white hover:text-gtn-teal transform hover:-translate-y-1"
                >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                        Send Message
                        <svg
                            className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                        </svg>
                    </span>
                </button>
            </div>
        </form>
    )
}
