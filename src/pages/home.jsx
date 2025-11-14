import FilterChip from "../components/filter-chip.jsx";
import FeedbackModal from "../components/FeedbackModal.jsx";
import FeedbackList from "../components/FeedbackList.jsx";
import Loading from "../components/Loading.jsx";
import ErrorFallback from "../components/ErrorFallback.jsx";
import { useState, useEffect, useRef, Suspense, use } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { Link } from "react-router-dom";
import svgIcons from "../assets/svg.jsx";
import { getFeedbacks } from "../api/feedback.js";
import RoadmapCard from "../components/roadmapCard.jsx";
import FilterCard from "../components/filterCard.jsx";

function SuggestionCount({ feedbackPromise, selectedFilter, sortOption }) {
    const response = use(feedbackPromise);

    const { productRequest } = response.data;

    const feedbackData = productRequest.comments.map(product => ({
        id: product.id,
        category: product.category,
        // upvotes: product.comments.upvotes,
        comments: productRequest.comments.length
    }));

    const sorted = [...feedbackData];
    console.log("sorted" , sorted[0]);
    switch(sortOption) {
        case "Most Upvotes":
            sorted.sort((a, b) => b.upvotes - a.upvotes);
            break;
        case "Least Upvotes":
            sorted.sort((a, b) => a.upvotes - b.upvotes);
            break;
        case "Most Comments":
            sorted.sort((a, b) => b.comments - a.comments);
            break;
        case "Least Comments":
            sorted.sort((a, b) => a.comments - b.comments);
            break;
        default:
            break;
    }

    console.log(selectedFilter);
    console.log(`sorted[0]`, sorted[0]?.category);


    const filtered = selectedFilter === "All"
        ? sorted
        : sorted.filter(item => item?.category?.toLowerCase() === selectedFilter?.toLowerCase());

    return (
        <h3 className="text-white text-[18px] font-bold">
            {filtered.length} Suggestions
        </h3>
    );
}

export default function Home(){
    const filters = ["All", "UI", "UX", "Enhancement", "Bug", "Feature"]
    const [selectedFilter, setSelectedFilter] = useState(filters[0])
    const [sortOption, setSortOption] = useState("Most Upvotes")
    const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isDrawerOpen, setIsDrawerOpen] = useState(false)
    const sortOptions = ["Most Upvotes", "Least Upvotes", "Most Comments", "Least Comments"]
    const dropdownRef = useRef(null)
    const roadMapObject = [
        {
            title: "Planned",
            count: 2,
            color: "F49F85"
        },
        {
            title: "In-Progress",
            count: 3,
            color: "AD1FEA"
        },
        {
            title: "Completed",
            count: 1,
            color: "62BCFA"
        }
    ]

    const [feedbackPromise] = useState(() => getFeedbacks());


    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsSortDropdownOpen(false);
            }
        };

        if (isSortDropdownOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isSortDropdownOpen])

    useEffect(() => {
        if (isDrawerOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isDrawerOpen])

    return(
        <div className="min-h-screen bg-[#F2F4FF] md:p-4 lg:p-10">
            <div className="max-w-7xl w-full flex flex-col lg:flex-row md:gap-6 mx-auto">
                <aside className="w-full lg:w-[255px] hidden md:flex md:flex-row lg:flex-col rounded-lg lg:sticky lg:top-10 lg:self-start lg:max-h-[calc(100vh-5rem)] lg:overflow-y-auto gap-2 lg:gap-0">
                    <div className="w-full lg:h-[137px] bg-linear-to-r from-[#7AD8FB] via-[#A337F6] to-[#FBB57A] rounded-lg mb-4 flex items-end">
                        <div className="p-4">
                            <p className="text-white text-[14px] font-bold">FrontEnd Mentor</p>
                            <p className="text-white text-[13px]">Feedback Board</p>
                        </div>
                    </div>

                    <FilterCard filters={filters} selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />

                    <RoadmapCard roadMapData={roadMapObject} />
                </aside>
                {/* Mobile AppBar - Fixed at top on mobile */}
                <aside className="md:hidden fixed top-0 left-0 right-0 z-30">
                    <div className="w-full p-4 flex justify-between bg-linear-to-r from-[#7AD8FB] via-[#A337F6] to-[#FBB57A]">
                        <div>
                            <p className="text-white text-[18px] font-bold">FrontEnd Mentor</p>
                            <p className="text-white text-[14px]">Feedback Board</p>
                        </div>
                        <button
                            onClick={() => setIsDrawerOpen(true)}
                            className="flex items-center cursor-pointer"
                            aria-label="Open menu"
                        >
                            <svg width="20" height="17" viewBox="0 0 20 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="20" height="3" fill="white"/>
                                <rect y="7" width="20" height="3" fill="white"/>
                                <rect y="14" width="20" height="3" fill="white"/>
                            </svg>
                        </button>
                    </div>
                </aside>

                {/* Mobile Drawer */}
                {isDrawerOpen && (
                    <>
                        {/* Backdrop */}
                        <div
                            className="fixed inset-0 bg-black/50 z-40 md:hidden"
                            onClick={() => setIsDrawerOpen(false)}
                        />

                        {/* Drawer */}
                        <div className={`fixed top-0 right-0 h-full w-[271px] bg-[#F7F8FD] z-50 md:hidden transform transition-transform duration-300 ease-in-out ${
                            isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
                        }`}>
                            {/* Drawer Header */}
                            <div className="p-6 flex justify-end">
                                <button
                                    onClick={() => setIsDrawerOpen(false)}
                                    className="cursor-pointer"
                                    aria-label="Close menu"
                                >
                                    {/* Close Icon */}
                                    <svg width="18" height="17" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M15.01 2.09L2 15.1" stroke="#647196" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M2 2.09L15.01 15.1" stroke="#647196" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </button>
                            </div>

                            {/* Drawer Content */}
                            <div className="px-6 pb-6 space-y-6">
                                <FilterCard
                                    filters={filters}
                                    selectedFilter={selectedFilter}
                                    setSelectedFilter={setSelectedFilter}
                                />

                                <RoadmapCard roadMapData={roadMapObject} />
                            </div>
                        </div>
                    </>
                )}

                {/* Content */}
                <main className="flex-1 min-h-[500px] md:min-h-0">
                    {/* Top Bar - Fixed below app bar on mobile, sticky on tablet/desktop */}
                    <div className="bg-[#373F68] h-[72px] md:rounded-lg px-6 flex items-center justify-between md:mb-6 fixed md:sticky top-[72px] md:top-0 left-0 right-0 z-20">
                        <div className="hidden md:flex items-center gap-4">
                            <div className="flex items-center justify-center">
                                {svgIcons.bulb()}
                            </div>
                            <Suspense fallback={<h3 className="text-white text-[18px] font-bold">Loading...</h3>}>
                                <SuggestionCount feedbackPromise={feedbackPromise} selectedFilter={selectedFilter} sortOption={sortOption} />
                            </Suspense>
                        </div>

                        
                        <div ref={dropdownRef} className="relative flex items-center gap-2">
                            <p className="text-[#F2F4FE] text-[14px]">Sort by :</p>
                            <button
                                onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
                                className="flex items-center gap-2 text-[#F2F4FE] text-[14px] font-bold hover:text-white transition-colors"
                            >
                                {sortOption}
                                {svgIcons.toggleDropdown({isSortDropdownOpen})}
                            </button>

                            {isSortDropdownOpen && (
                                <div className="absolute top-12 right-0 bg-white rounded-lg shadow-xl w-[255px] py-2 z-10">
                                    {sortOptions.map((option) => (
                                        <button
                                            key={option}
                                            onClick={() => {
                                                setSortOption(option);
                                                setIsSortDropdownOpen(false);
                                            }}
                                            className="w-full text-left px-6 py-3 text-[#647196] text-[16px] hover:text-[#AD1FEA] transition-colors border-b border-[#3A4374]/15 last:border-b-0 flex items-center justify-between"
                                        >
                                            <span>{option}</span>
                                            {sortOption === option && (
                                                <svg width="13" height="11" viewBox="0 0 13 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M1 5.23287L4.5 9L12 1" stroke="#AD1FEA" strokeWidth="2"/>
                                                </svg>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-[#C75AF6] rounded-lg px-4 py-2 text-white cursor-pointer hover:bg-[#C75AF6]/90 transition-colors font-bold text-[14px]"
                        >
                            + Add Feedback
                        </button>
                        
                    </div>

                    {/* Feedback List with Suspense and Error Boundary */}
                    {/* Add padding-top on mobile to account for fixed headers (72px app bar + 72px top bar = 144px) */}
                    <div className="pt-[144px] md:pt-0">
                        <ErrorBoundary
                            FallbackComponent={ErrorFallback}
                            onReset={() => window.location.reload()}
                        >
                            <Suspense fallback={<Loading />}>
                                <FeedbackList
                                    feedbackPromise={feedbackPromise}
                                    selectedFilter={selectedFilter}
                                    sortOption={sortOption}
                                />
                            </Suspense>
                        </ErrorBoundary>
                    </div>
                </main>
            </div>

            {/* Feedback Modal */}
            <FeedbackModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    )
}