import { FC } from 'react';
import Head from 'next/head';

const Products: FC = () => {
  return (
    <div className="container mx-auto p-4">
      <Head>
        <title>Products - Enterprise Application</title>
      </Head>
      <h1 className="text-3xl font-bold">Products</h1>
      <p className="mt-2">Explore our range of products and services.</p>
      {/* Add product listing components */}
    </div>
  );
};

export default Products;
