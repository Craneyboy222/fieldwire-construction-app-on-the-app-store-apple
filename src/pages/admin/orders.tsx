import React from 'react';
import useSWR from 'swr';
import { fetcher } from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { OrderList } from '../../components/OrderList';

const AdminOrdersPage: React.FC = () => {
  const { data, error } = useSWR('/api/orders', fetcher);

  if (error) return <ErrorMessage message="Failed to load orders." />;
  if (!data) return <LoadingSpinner />;

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Orders</h1>
      <OrderList orders={data} />
    </main>
  );
};

export default AdminOrdersPage;