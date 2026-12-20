import PropTypes from 'prop-types';

function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="category-filter" role="group" aria-label="Filter kategori">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`category-tag ${selected === category ? 'category-tag--active' : ''}`}
          aria-pressed={selected === category}
          onClick={() => onSelect(selected === category ? '' : category)}
        >
          {`#${category}`}
        </button>
      ))}
    </div>
  );
}

CategoryFilter.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  selected: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default CategoryFilter;
