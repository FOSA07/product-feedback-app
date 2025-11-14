import { Link } from "react-router-dom";

export default function RoadmapCard({ roadMapData }) {
    return (
        <div className="w-full bg-white rounded-lg mb-4 p-4 flex flex-col gap-6">
            <div className="flex justify-between">
                <h3 className="text-[#4661E6] text-sm font-bold mb-2">Roadmap</h3>
                <Link to="/roadmap" className="text-[#8397F8] text-[13px] font-normal underline">View</Link>
            </div>
            <div className="flex flex-col gap-2">
                {roadMapData.map((item, index) => (
                    <div key={index} className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <div className={`h-2 w-2 bg-[#${item.color}] rounded-full`}></div>
                            <p className="text-[#647196] text-[14px]">{item.title}</p>
                        </div>
                        <p className="text-[#647196] text-[14px] font-bold">{item.count}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}