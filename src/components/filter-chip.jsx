export default function FilterChip({ filter, selected, onSelect }){
    const isActive = selected === filter;

    return(
        <div
            onClick={() => onSelect(filter)}
            className={`rounded-lg px-4 py-1 font-semibold cursor-pointer transition-colors ${
                isActive
                    ? 'bg-[#4661E6] text-white'
                    : 'bg-[#F2F4FF] text-[#4661E6] hover:bg-[#CFD7FF]'
            }`}
        >
            <span className="text-[13px] font-normal">{filter}</span>
        </div>
    )
}