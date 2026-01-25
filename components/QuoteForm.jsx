'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function QuoteForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        service: '',
        budget: '',
        message: '',
    })

    const [focused, setFocused] = useState({
        name: false,
        email: false,
        company: false,
        service: false,
        budget: false,
        message: false,
    })

    const handleFocus = (field) => {
        setFocused((prev) => ({ ...prev, [field]: true }))
    }

    const handleBlur = (field) => {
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
        console.log(formData)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="relative group">
                    <input
                        type="text"
                        name="name"
                        id="name"
                        className="w-full bg-transparent border-2 border-gray-200 rounded-xl px-4 py-3.5 text-gtn-neutral-dark focus:border-gtn-teal focus:outline-none transition-all duration-200"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => handleFocus('name')}
                        onBlur={() => handleBlur('name')}
                    />
                    <label
                        className={`absolute left-4 pointer-events-none transition-all duration-200 ease-out ${focused.name || formData.name
                            ? '-top-2.5 bg-white px-2 text-xs font-bold text-gtn-teal tracking-wider uppercase shadow-sm rounded-md'
                            : 'top-3.5 text-gray-500'
                            }`}
                    >
                        Name
                    </label>
                </div>

                {/* Company */}
                <div className="relative group">
                    <input
                        type="text"
                        name="company"
                        id="company"
                        className="w-full bg-transparent border-2 border-gray-200 rounded-xl px-4 py-3.5 text-gtn-neutral-dark focus:border-gtn-teal focus:outline-none transition-all duration-200"
                        value={formData.company}
                        onChange={handleChange}
                        onFocus={() => handleFocus('company')}
                        onBlur={() => handleBlur('company')}
                    />
                    <label
                        className={`absolute left-4 pointer-events-none transition-all duration-200 ease-out ${focused.company || formData.company
                            ? '-top-2.5 bg-white px-2 text-xs font-bold text-gtn-teal tracking-wider uppercase shadow-sm rounded-md'
                            : 'top-3.5 text-gray-500'
                            }`}
                    >
                        Company
                    </label>
                </div>

                {/* Email */}
                <div className="col-span-1 md:col-span-2 relative group">
                    <input
                        type="email"
                        name="email"
                        id="email"
                        className="w-full bg-transparent border-2 border-gray-200 rounded-xl px-4 py-3.5 text-gtn-neutral-dark focus:border-gtn-teal focus:outline-none transition-all duration-200"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => handleFocus('email')}
                        onBlur={() => handleBlur('email')}
                    />
                    <label
                        className={`absolute left-4 pointer-events-none transition-all duration-200 ease-out ${focused.email || formData.email
                            ? '-top-2.5 bg-white px-2 text-xs font-bold text-gtn-teal tracking-wider uppercase shadow-sm rounded-md'
                            : 'top-3.5 text-gray-500'
                            }`}
                    >
                        Email Address
                    </label>
                </div>

                {/* Service Selection */}
                <div className="relative group">
                    <div className="relative">
                        <select
                            name="service"
                            id="service"
                            className="w-full bg-transparent border-2 border-gray-200 rounded-xl px-4 py-3.5 text-gtn-neutral-dark focus:border-gtn-teal focus:outline-none appearance-none transition-all duration-200 cursor-pointer"
                            value={formData.service}
                            onChange={handleChange}
                            onFocus={() => handleFocus('service')}
                            onBlur={() => handleBlur('service')}
                        >
                            <option value=""></option>
                            <option value="import-export">Import & Export</option>
                            <option value="advertising">Advertising & Branding</option>
                            <option value="events">Event Organization</option>
                            <option value="humanitarian">Humanitarian Solutions</option>
                        </select>
                        <label
                            className={`absolute left-4 pointer-events-none transition-all duration-200 ease-out ${focused.service || formData.service
                                ? '-top-2.5 bg-white px-2 text-xs font-bold text-gtn-teal tracking-wider uppercase shadow-sm rounded-md'
                                : 'top-3.5 text-gray-500'
                                }`}
                        >
                            Service
                        </label>
                        <div className="absolute right-4 top-4 pointer-events-none text-gray-500">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Budget Range */}
                <div className="relative group">
                    <div className="relative">
                        <select
                            name="budget"
                            id="budget"
                            className="w-full bg-transparent border-2 border-gray-200 rounded-xl px-4 py-3.5 text-gtn-neutral-dark focus:border-gtn-teal focus:outline-none appearance-none transition-all duration-200 cursor-pointer"
                            value={formData.budget}
                            onChange={handleChange}
                            onFocus={() => handleFocus('budget')}
                            onBlur={() => handleBlur('budget')}
                        >
                            <option value=""></option>
                            <option value="under-50k">Less than $50k</option>
                            <option value="50k-100k">$50k - $100k</option>
                            <option value="100k-500k">$100k - $500k</option>
                            <option value="over-500k">$500k+</option>
                        </select>
                        <label
                            className={`absolute left-4 pointer-events-none transition-all duration-200 ease-out ${focused.budget || formData.budget
                                ? '-top-2.5 bg-white px-2 text-xs font-bold text-gtn-teal tracking-wider uppercase shadow-sm rounded-md'
                                : 'top-3.5 text-gray-500'
                                }`}
                        >
                            Budget (Opt)
                        </label>
                        <div className="absolute right-4 top-4 pointer-events-none text-gray-500">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Message */}
                <div className="col-span-1 md:col-span-2 relative group">
                    <textarea
                        name="message"
                        id="message"
                        rows="4"
                        className="w-full bg-transparent border-2 border-gray-200 rounded-xl px-4 py-3.5 text-gtn-neutral-dark focus:border-gtn-teal focus:outline-none resize-none transition-all duration-200"
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => handleFocus('message')}
                        onBlur={() => handleBlur('message')}
                    ></textarea>
                    <label
                        className={`absolute left-4 pointer-events-none transition-all duration-200 ease-out ${focused.message || formData.message
                            ? '-top-2.5 bg-white px-2 text-xs font-bold text-gtn-teal tracking-wider uppercase shadow-sm rounded-md'
                            : 'top-3.5 text-gray-500'
                            }`}
                    >
                        Details in brief
                    </label>
                </div>
            </div>

            <div className="pt-4 flex justify-end">
                <button
                    type="submit"
                    className="w-full md:w-auto bg-gtn-teal border-2 border-gtn-teal text-white px-10 py-5 rounded-none rounded-tl-2xl text-lg font-bold font-heading shadow-lg hover:shadow-xl hover:bg-white hover:text-gtn-teal transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                    Submit Request
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                </button>
            </div>
        </form>
    )
}
