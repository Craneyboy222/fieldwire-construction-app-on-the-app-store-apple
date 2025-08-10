import React from 'react';
import useSWR from 'swr';
import { fetcher } from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { ProductList } from '../../components/ProductList';

const AdminProductsPage: React.FC = () => {
  const { data, error } = useSWR('/api/products', fetcher);

  if (error) return <ErrorMessage message="Failed to load products." />;
  if (!data) return <LoadingSpinner />;

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Products</h1>
      <ProductList products={data} />
    </main>
  );
};

export default AdminProductsPage;