import { FC } from 'react';
import Head from 'next/head';

const Profile: FC = () => {
  return (
    <div className="container mx-auto p-4">
      <Head>
        <title>Profile - Enterprise Application</title>
      </Head>
      <h1 className="text-3xl font-bold">User Profile</h1>
      <p className="mt-2">Manage your profile information and settings here.</p>
      {/* Add profile management components */}
    </div>
  );
};

export default Profile;
