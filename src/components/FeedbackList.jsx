import { use } from "react";
import { useNavigate } from "react-router-dom";
import svgIcons from "../assets/svg.jsx";

export default function FeedbackList({ feedbackPromise, selectedFilter, sortOption }) {
    const navigate = useNavigate();
    const response = use(feedbackPromise);
    console.log(response);

    const { productRequest } = response.data;
    console.log(productRequest.comments[0]);
    console.log(productRequest.comments[0].replies.length);
    
    const feedbackData = productRequest.comments.map(product => ({
        id: product.id,
        title: product.title,
        description: product.content,
        category: product.category,
        upvotes: product.upvotes, 
        comments: product.length,
        replies: product.replies?.length ?? 0
    }));
    
    
    const getSortedFeedback = () => {
        const sorted = [...feedbackData];
        switch(sortOption) {
            case "Most Upvotes":
                return sorted.sort((a, b) => b.upvotes - a.upvotes);
            case "Least Upvotes":
                return sorted.sort((a, b) => a.upvotes - b.upvotes);
            case "Most Comments":
                return sorted.sort((a, b) => b.replies - a.replies);
            case "Least Comments":
                return sorted.sort((a, b) => a.replies - b.replies);
            default:
                return sorted;
        }
    };
    
    
    const getFilteredFeedback = () => {
        const sorted = getSortedFeedback();
        if (selectedFilter === "All") {
            return sorted;
        }
        return sorted.filter(item => 
            item.category.toLowerCase() === selectedFilter.toLowerCase()
        );
    };
    
    const displayedFeedback = getFilteredFeedback();
    console.log(displayedFeedback);
    console.log(displayedFeedback[1]);
    
    return (
        <>
            {displayedFeedback.length > 0 ? (
                <div className="flex flex-col gap-5 p-6">
                    {displayedFeedback.map((item) => (
                        <div key={item.id} className="bg-white rounded-lg p-6">
                            <div className="md:flex gap-4">
                                
                                <div className="hidden md:block">
                                    <div className="flex flex-col items-center gap-2 bg-[#F2F4FF] px-4 py-2 rounded-lg cursor-pointer hover:bg-[#CFD7FF] transition-colors">
                                        <svg width="10" height="7" viewBox="0 0 10 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 6L5 2L9 6" stroke="#4661E6" strokeWidth="2"/>
                                        </svg>
                                        <span className="text-[#3A4374] font-bold text-[13px]">{item.upvotes}</span>
                                    </div>
                                </div>
                                
                                {/* Content */}
                                <div className="flex-1">
                                    <h3
                                        onClick={() => navigate(`/feedback/${item.id}`)}
                                        className="text-[#3A4374] text-[18px] font-bold mb-2 hover:text-[#4661E6] cursor-pointer transition-colors"
                                    >
                                        {item.title}
                                    </h3>
                                    <p className="text-[#647196] text-[16px] mb-3">
                                        {item.description}
                                    </p>
                                    <span className="inline-block bg-[#F2F4FF] text-[#4661E6] px-4 py-2 rounded-lg text-[13px] font-semibold">
                                        {item.category}
                                    </span>
                                </div>
                                
                                <div className="flex items-center justify-between gap-2">
                                    <div className="md:hidden mt-6">
                                        <div className="flex items-center gap-2 bg-[#F2F4FF] px-4 py-2 rounded-lg cursor-pointer hover:bg-[#CFD7FF] transition-colors">
                                            <svg width="10" height="7" viewBox="0 0 10 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1 6L5 2L9 6" stroke="#4661E6" strokeWidth="2"/>
                                            </svg>
                                            <span className="text-[#3A4374] font-bold text-[13px]">{item.upvotes}</span>
                                        </div>
                                    </div>
                                    {/* Comments */}
                                    <div className="flex items-center gap-2 mt-6 md:mt-0">
                                        <svg width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M2.62074 16H1.34534L2.24718 15.0895C2.73344 14.5986 3.0371 13.9601 3.11873 13.2674C1.03637 11.8878 0 9.88917 0 7.79388C0 3.92832 3.51913 0 9.0305 0C14.8692 0 18 3.61479 18 7.45522C18 11.321 14.8361 14.9333 9.0305 14.9333C8.0135 14.9333 6.95226 14.7963 6.00478 14.5448C5.10787 15.4735 3.89262 16 2.62074 16Z" fill="#CDD2EE"/>
                                        </svg>

                                        <span className="text-[#3A4374] font-bold text-[16px]">{item.replies}</span>
                                    </div>
                                </div>
                                
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-white rounded-lg p-12  m-6 md:m-0 text-center flex flex-col items-center gap-4">
                    <div className="max-w-md mx-auto flex flex-col items-center gap-4">
                        {svgIcons.noFeedback()}
                        <h3 className="text-[#3A4374] text-[24px] font-bold mb-4">There is no feedback yet.</h3>
                        <p className="text-[#647196] text-[16px]">
                            Got a suggestion? Found a bug that needs to be squashed? We love hearing about new ideas to improve our app.
                        </p>
                        <button
                            onClick={() => window.location.href = '/feedback-form'}
                            className="bg-[#C75AF6] rounded-lg px-6 py-3 text-white cursor-pointer hover:bg-[#C75AF6]/90 transition-colors font-bold text-[14px] mt-6"
                        >
                            + Add Feedback
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}

