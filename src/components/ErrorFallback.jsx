export default function ErrorFallback({ error, resetErrorBoundary }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] gap-6 p-8">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                <svg 
                    width="40" 
                    height="40" 
                    viewBox="0 0 40 40" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <circle cx="20" cy="20" r="20" fill="#EF4444"/>
                    <path 
                        d="M20 12V22M20 28V28.5" 
                        stroke="white" 
                        strokeWidth="3" 
                        strokeLinecap="round"
                    />
                </svg>
            </div>
            
            <div className="text-center max-w-md">
                <h2 className="text-[#3A4374] text-[24px] font-bold mb-3">
                    Oops! Something went wrong
                </h2>
                <p className="text-[#647196] text-[16px] mb-2">
                    {error?.message || 'Failed to load feedbacks. Please try again.'}
                </p>
                {error?.response?.data?.message && (
                    <p className="text-[#647196] text-[14px] italic mb-2">
                        {error.response.data.message}
                    </p>
                )}
                {error?.response?.status && (
                    <p className="text-[#647196] text-[14px] mb-2">
                        Status: {error.response.status}
                    </p>
                )}
                {error?.config?.url && (
                    <p className="text-[#647196] text-[12px] font-mono bg-gray-100 p-2 rounded">
                        Endpoint: {error.config.baseURL}{error.config.url}
                    </p>
                )}
            </div>
            
            {resetErrorBoundary && (
                <button
                    onClick={resetErrorBoundary}
                    className="bg-[#AD1FEA] text-white rounded-[10px] px-8 py-3 font-bold text-[14px] hover:bg-[#C75AF6] transition-colors"
                >
                    Try Again
                </button>
            )}
        </div>
    );
}

