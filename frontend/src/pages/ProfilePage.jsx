import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import ProfileSettings from '../components/auth/ProfileSettings';

const ProfilePage = () => {
    const { user } = useAuth();

    return (
        <div>
            <Header />
            <main className="profile-page">
                <h1>Profile Page</h1>
                {user ? (
                    <ProfileSettings user={user} />
                ) : (
                    <p>Please log in to view your profile.</p>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default ProfilePage;