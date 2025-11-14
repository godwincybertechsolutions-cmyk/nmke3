import React from 'react';

interface CategoryCardProps {
  icon: React.ReactElement;
  title: string;
  description: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-gray-50 p-8 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-brand-orange">
      <div className="text-brand-orange mb-4 w-16 h-16 mx-auto flex items-center justify-center bg-brand-orange/10 rounded-full">
        {React.cloneElement(icon, { className: 'w-8 h-8' })}
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default CategoryCard;
