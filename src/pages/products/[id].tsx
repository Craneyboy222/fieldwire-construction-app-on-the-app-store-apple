import { FC } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

const ProductDetail: FC = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="container mx-auto p-4">
      <Head>
        <title>Product Detail - Enterprise Application</title>
      </Head>
      <h1 className="text-3xl font-bold">Product Detail</h1>
      <p className="mt-2">Details for product {id}</p>
      {/* Add detailed product information components */}
    </div>
  );
};

export default ProductDetail;
