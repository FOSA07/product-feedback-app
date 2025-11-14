import { useNavigate, useParams } from "react-router-dom";
import { useState, Suspense, use } from "react";
import { ErrorBoundary } from "react-error-boundary";
import svgIcons from "../assets/svg.jsx";
import { getFeedbacks } from "../api/feedback.js";
import Loading from "../components/Loading.jsx";
import ErrorFallback from "../components/ErrorFallback.jsx";

function FeedbackDetail({ feedbackPromise, feedbackId }) {
    const navigate = useNavigate();
    const response = use(feedbackPromise);
    const { productRequest } = response.data;

    const feedbackRequest = productRequest.comments.find(pr => pr.id === feedbackId);

    if (!feedbackRequest) {
        return (
            <div className="min-h-screen bg-[#F2F4FF] p-4 lg:p-10">
                <div className="max-w-3xl mx-auto">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-4 mb-6 text-[#647196] hover:underline transition-all"
                    >
                        {svgIcons.caretLeft()}
                        <span className="text-[14px] font-bold">Go Back</span>
                    </button>
                    <div className="bg-white rounded-lg p-12 text-center">
                        <h3 className="text-[#3A4374] text-[24px] font-bold mb-4">Feedback not found</h3>
                        <p className="text-[#647196] text-[16px]">The feedback you're looking for doesn't exist.</p>
                    </div>
                </div>
            </div>
        );
    }
    console.log("feedbackRequest", feedbackRequest);

    const totalUpvotes = feedbackRequest.upvotes;
    const totalComments = feedbackRequest.replies?.length || 0;

    return (
        <div className="min-h-screen bg-[#F2F4FF] p-4 lg:p-10">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-4 text-[#647196] hover:underline transition-all"
                    >
                        {svgIcons.caretLeft()}
                        <span className="text-[14px] font-bold">Go Back</span>
                    </button>
                    <button className="bg-[#4661E6] rounded-lg px-6 py-3 text-white cursor-pointer hover:bg-[#4661E6]/90 transition-colors font-bold text-[14px]">
                        Edit Feedback
                    </button>
                </div>

                {/* Feedback Card */}
                <div className="bg-white rounded-lg p-6 mb-6">
                    <div className="flex gap-4">
                        {/* Upvote Button */}
                        <div>
                            <div className="flex flex-col items-center gap-2 bg-[#F2F4FF] px-4 py-2 rounded-lg cursor-pointer hover:bg-[#CFD7FF] transition-colors">
                                <svg width="10" height="7" viewBox="0 0 10 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1 6L5 2L9 6" stroke="#4661E6" strokeWidth="2"/>
                                </svg>
                                <span className="text-[#3A4374] font-bold text-[13px]">{totalUpvotes}</span>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                            <h3 className="text-[#3A4374] text-[18px] font-bold mb-2">
                                {feedbackRequest.title}
                            </h3>
                            <p className="text-[#647196] text-[16px] mb-3">
                                {feedbackRequest.description}
                            </p>
                            <span className="inline-block bg-[#F2F4FF] text-[#4661E6] px-4 py-2 rounded-lg text-[13px] font-semibold">
                                {feedbackRequest.category}
                            </span>
                        </div>

                        {/* Comments Count */}
                        <div className="flex items-center gap-2">
                            <svg width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M2.62074 16H1.34534L2.24718 15.0895C2.73344 14.5986 3.0371 13.9601 3.11873 13.2674C1.03637 11.8878 0 9.88917 0 7.79388C0 3.92832 3.51913 0 9.0305 0C14.8692 0 18 3.61479 18 7.45522C18 11.321 14.8361 14.9333 9.0305 14.9333C8.0135 14.9333 6.95226 14.7963 6.00478 14.5448C5.10787 15.4735 3.89262 16 2.62074 16Z" fill="#CDD2EE"/>
                            </svg>
                            <span className="text-[#3A4374] font-bold text-[16px]">{totalComments}</span>
                        </div>
                    </div>
                </div>

                {/* Comments Section */}
                {totalComments > 0 && (
                    <div className="bg-white rounded-lg p-6">
                        <h3 className="text-[#3A4374] text-[18px] font-bold mb-6">{totalComments} Comments</h3>
                        <div className="space-y-6">
                            {feedbackRequest.replies.map((comment, index) => (
                                <div key={index} className={index !== feedbackRequest.replies.length - 1 ? "pb-6 border-b border-[#F2F4FF]" : ""}>
                                    {/* Comment Header */}
                                    
                                    <div className="flex items-start gap-4 mb-4">
                                        <img
                                            src={comment.user.image}
                                            alt={comment.user.name}
                                            className="w-10 h-10 rounded-full"
                                        />
                                        <div className="flex-1">
                                            <h4 className="text-[#3A4374] text-[14px] font-bold">{comment.user.name}</h4>
                                            <p className="text-[#647196] text-[14px]">@{comment.user.username}</p>
                                        </div>
                                        <button className="text-[#4661E6] text-[13px] font-semibold hover:underline">
                                            Reply
                                        </button>
                                    </div>

                                    {/* Comment Content */}
                                    <p className="text-[#647196] text-[15px] ml-14">{comment.content}</p>

                                    <div className="ml-14 mt-6 flex gap-4">
                                        <textarea 
                                            className="w-full border border-transparent bg-[#F7F8FD] rounded-[5px] px-6 py-3 text-[#3A4374] text-[15px] focus:outline-none focus:border-[#4661E6] resize-none"
                                            placeholder="Add a comment..."
                                        />
                                        <div>
                                            <button className="bg-[#AD1FEA] rounded-lg px-6 py-2 text-white cursor-pointer hover:bg-[#AD1FEA]/90 transition-colors font-bold text-[14px]">
                                                Reply
                                            </button>
                                        </div>
                                        
                                    </div>

                                    {/* Replies */}
                                    {comment.replies && comment.replies.length > 0 && (
                                        <div className="ml-14 mt-6 space-y-6">
                                            {comment.replies.map((reply, replyIndex) => (
                                                <div key={replyIndex}>
                                                    <div className="flex items-start gap-4 mb-4">
                                                        <img
                                                            src={reply.user.image}
                                                            alt={reply.user.name}
                                                            className="w-10 h-10 rounded-full"
                                                        />
                                                        <div className="flex-1">
                                                            <h4 className="text-[#3A4374] text-[14px] font-bold">{reply.user.name}</h4>
                                                            <p className="text-[#647196] text-[14px]">@{reply.user.username}</p>
                                                        </div>
                                                        <button className="text-[#4661E6] text-[13px] font-semibold hover:underline">
                                                            Reply
                                                        </button>
                                                    </div>
                                                    <p className="text-[#647196] text-[15px] ml-14">
                                                        <span className="text-[#AD1FEA] font-bold">@{reply.replyingTo}</span> {reply.content}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function Comment() {
    const { id } = useParams();
    const [feedbackPromise] = useState(() => getFeedbacks());

    return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={() => window.location.reload()}>
            <Suspense fallback={<Loading />}>
                <FeedbackDetail feedbackPromise={feedbackPromise} feedbackId={id} />
            </Suspense>
        </ErrorBoundary>
    );
}