import { FC } from 'react';
import Link from 'next/link';
import Head from 'next/head';

const Home: FC = () => {
  return (
    <div className="container mx-auto p-4">
      <Head>
        <title>Enterprise Application</title>
        <meta name="description" content="Welcome to the Enterprise Application" />
      </Head>
      <header className="text-center py-5">
        <h1 className="text-4xl font-bold">Enterprise Application</h1>
        <p className="mt-2">Manage your projects efficiently.</p>
      </header>
      <nav className="flex justify-center space-x-4">
        <Link href="/dashboard">
          <a className="text-blue-500 hover:underline">Dashboard</a>
        </Link>
        <Link href="/login">
          <a className="text-blue-500 hover:underline">Login</a>
        </Link>
        <Link href="/register">
          <a className="text-blue-500 hover:underline">Register</a>
        </Link>
      </nav>
    </div>
  );
};

export default Home;
