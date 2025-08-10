import React from 'react';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import { fetcher } from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { OrderDetails } from '../../components/OrderDetails';

const OrderPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const { data, error } = useSWR(id ? `/api/orders/${id}` : null, fetcher);

  if (error) return <ErrorMessage message="Failed to load order details." />;
  if (!data) return <LoadingSpinner />;

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">Order Details</h1>
      <OrderDetails order={data} />
    </main>
  );
};

export default OrderPage;