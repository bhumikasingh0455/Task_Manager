// ============================================================
// components/FilterBar.jsx - All / Incomplete / Completed filters
// ============================================================

const FilterBar = ({ activeFilter, onFilterChange, counts }) => {
  const filters = [
    { key: 'all', label: 'All', icon: '◈' },
    { key: 'incomplete', label: 'Incomplete', icon: '○' },
    { key: 'completed', label: 'Completed', icon: '✓' },
  ];

  return (
    <div className="filter-bar">
      {filters.map(({ key, label, icon }) => (
        <button
          key={key}
          className={`filter-btn ${activeFilter === key ? 'active' : ''}`}
          onClick={() => onFilterChange(key)}
        >
          <span>{icon}</span>
          {label}
          <span className="count-badge">{counts[key]}</span>
        </button>
      ))}
    </div>
  );
};

export default FilterBar;
