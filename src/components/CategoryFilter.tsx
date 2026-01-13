import React from 'react';

interface CategoryFilterProps {
    categories: string[];
    activeCategory: string;
    onSelectCategory: (category: string) => void;
}

const CategoryFilter = ({ categories, activeCategory, onSelectCategory }: CategoryFilterProps) => {
    return (
        <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onSelectCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all capitalize
            ${activeCategory === category
                            ? 'bg-blue-900 text-white shadow-lg scale-105' // સિલેક્ટ થયેલું બટન
                            : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100' // બાકીના બટન
                        }
          `}
                >
                    {/* ડેટામાં 'work-from-home' છે, આપણે તેને 'Work From Home' જેવું સારું દેખાડીશું */}
                    {category.replace(/-/g, ' ')}
                </button>
            ))}
        </div>
    );
};

export default CategoryFilter;