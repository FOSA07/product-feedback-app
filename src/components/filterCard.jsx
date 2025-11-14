import FilterChip from "./filter-chip.jsx";

export default function FilterCard({filters, selectedFilter, setSelectedFilter}) {
    return(
        <div className="w-full bg-white rounded-lg mb-4 p-4">
            <div className="flex flex-wrap gap-1.5">
                {filters.map((filter) => (
                    <FilterChip
                        key={filter}
                        filter={filter}
                        selected={selectedFilter}
                        onSelect={setSelectedFilter}
                    />
                ))}
            </div>
        </div>
    )
}