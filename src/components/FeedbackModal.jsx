import { useState, useRef, useEffect, useActionState } from "react";
import { useNavigate } from "react-router-dom";
import svgIcons from "../assets/svg.jsx";
import { addFeedback } from "../api/feedback.js";

export default function FeedbackModal({ isOpen, onClose }) {
    const [category, setCategory] = useState("Feature");
    const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
    const categories = ["Feature", "UI", "UX", "Enhancement", "Bug"];
    const categoryDropdownRef = useRef(null);
    const formRef = useRef(null);
    const navigate = useNavigate();

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target)) {
                setIsCategoryDropdownOpen(false);
            }
        };

        if (isCategoryDropdownOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isCategoryDropdownOpen]);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Server action for form submission
    const submitFeedbackAction = async (prevState, formData) => {
        try {
            const data = {
                title: formData.get('title'),
                category: category.toLowerCase(),
                description: formData.get('description'),
            };

            const response = await addFeedback(data);

            return {
                success: true,
                message: 'Feedback submitted successfully!',
                data: response.feedback,
                error: null
            };
        } catch (error) {
            return {
                success: false,
                message: null,
                data: null,
                error: error.response?.data?.message || error.message || 'Failed to submit feedback. Please try again.'
            };
        }
    };

    // useActionState hook
    const [state, formAction, isPending] = useActionState(submitFeedbackAction, {
        success: null,
        message: null,
        data: null,
        error: null
    });

    // Handle successful submission
    useEffect(() => {
        if (state.success) {
            // Reset form
            if (formRef.current) {
                formRef.current.reset();
            }
            setCategory("Feature");

            // Close modal after 1.5 seconds
            const timer = setTimeout(() => {
                onClose();
            }, 1500);

            return () => clearTimeout(timer);
        }
    }, [state.success, onClose]);

    // const handleGoToForm = () => {
    //     onClose();
    //     navigate('/feedback-form');
    // };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-[540px] max-h-[90vh] overflow-y-auto relative">
                
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-[#647196] hover:text-[#3A4374] transition-colors"
                >
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                </button>

                <div className="p-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#E84D70] via-[#A337F6] to-[#28A7ED] rounded-full flex items-center justify-center mb-6">
                        {svgIcons.whitePlus()}
                    </div>

                    <h2 className="text-[#3A4374] text-[24px] font-bold mb-6">Create New Feedback</h2>

                    {state.success && (
                        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 flex items-center gap-2">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="10" cy="10" r="10" fill="#10B981"/>
                                <path d="M6 10L9 13L14 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span className="font-semibold">{state.message}</span>
                        </div>
                    )}

                    {state.error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 flex items-center gap-2">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="10" cy="10" r="10" fill="#EF4444"/>
                                <path d="M10 6V11M10 14V14.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                            <span className="font-semibold">{state.error}</span>
                        </div>
                    )}

                    <form ref={formRef} action={formAction}>
                        <div className="mb-6">
                            <label htmlFor="title" className="block mb-2">
                                <span className="block text-[#3A4374] text-[14px] font-bold mb-1">Feedback Title</span>
                                <span className="block text-[#647196] text-[14px] mb-4">Add a short, descriptive headline</span>
                            </label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                required
                                className="w-full border border-transparent bg-[#F7F8FD] rounded-[5px] px-6 py-3 text-[#3A4374] text-[15px] focus:outline-none focus:border-[#4661E6]"
                                placeholder="e.g. Add dark mode"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block mb-2">
                                <span className="block text-[#3A4374] text-[14px] font-bold mb-1">Category</span>
                                <span className="block text-[#647196] text-[14px] mb-4">Choose a category for your feedback</span>
                            </label>
                            <div ref={categoryDropdownRef} className="relative">
                                <button
                                    type="button"
                                    onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                                    className="w-full border border-transparent bg-[#F7F8FD] rounded-[5px] px-6 py-3 text-[#3A4374] text-[15px] focus:outline-none focus:border-[#4661E6] flex items-center justify-between"
                                >
                                    <span>{category}</span>
                                    <svg
                                        className={`w-3 h-2 transition-transform ${isCategoryDropdownOpen ? 'rotate-180' : ''}`}
                                        viewBox="0 0 10 7"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path d="M1 1L5 5L9 1" stroke="#4661E6" strokeWidth="2"/>
                                    </svg>
                                </button>

                                {isCategoryDropdownOpen && (
                                    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-[5px] shadow-xl border border-[#3A4374]/10 z-10">
                                        {categories.map((cat) => (
                                            <button
                                                key={cat}
                                                type="button"
                                                onClick={() => {
                                                    setCategory(cat);
                                                    setIsCategoryDropdownOpen(false);
                                                }}
                                                className="w-full text-left px-6 py-3 text-[#647196] text-[16px] hover:text-[#AD1FEA] transition-colors border-b border-[#3A4374]/15 last:border-b-0 flex items-center justify-between"
                                            >
                                                <span>{cat}</span>
                                                {category === cat && (
                                                    <svg width="13" height="11" viewBox="0 0 13 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1 5.23287L4.5 9L12 1" stroke="#AD1FEA" strokeWidth="2"/>
                                                    </svg>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="mb-8">
                            <label htmlFor="description" className="block mb-2">
                                <span className="block text-[#3A4374] text-[14px] font-bold mb-1">Feedback Detail</span>
                                <span className="block text-[#647196] text-[14px] mb-4">Include any specific comments on what should be improved, added, etc.</span>
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                required
                                rows="4"
                                className="w-full border border-transparent bg-[#F7F8FD] rounded-[5px] px-6 py-3 text-[#3A4374] text-[15px] focus:outline-none focus:border-[#4661E6] resize-none"
                                placeholder="e.g. It would be great to have a dark mode option for better viewing at night..."
                            />
                        </div>

                        <input type="hidden" name="category" value={category.toLowerCase()} />
                        
                        <div className="flex gap-4 md:flex-row sm:flex-col-reverse">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={isPending}
                                className="flex-1 bg-[#3A4374] text-white rounded-[10px] px-6 py-3 font-bold text-[14px] hover:bg-[#656EA3] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isPending}
                                className="flex-1 bg-[#AD1FEA] text-white rounded-[10px] px-6 py-3 font-bold text-[14px] hover:bg-[#C75AF6] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isPending ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Submitting...
                                    </span>
                                ) : 'Add Feedback'}
                            </button>
                                                        
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

