import { FC } from 'react';
import Head from 'next/head';

const Dashboard: FC = () => {
  return (
    <div className="container mx-auto p-4">
      <Head>
        <title>Dashboard - Enterprise Application</title>
      </Head>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-2">Welcome to your project management dashboard.</p>
      {/* Add components such as Project List, Task Overview, etc. */}
    </div>
  );
};

export default Dashboard;
