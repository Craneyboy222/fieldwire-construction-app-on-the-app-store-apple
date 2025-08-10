import React from 'react';
import useSWR from 'swr';
import { fetcher } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { CategoryList } from '../components/CategoryList';

const CategoriesPage: React.FC = () => {
  const { data, error } = useSWR('/api/categories', fetcher);

  if (error) return <ErrorMessage message="Failed to load categories." />;
  if (!data) return <LoadingSpinner />;

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">Categories</h1>
      <CategoryList categories={data} />
    </main>
  );
};

export default CategoriesPage;