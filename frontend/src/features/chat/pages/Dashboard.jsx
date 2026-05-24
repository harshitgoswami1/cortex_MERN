import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import useAuth from '../../auth/hook/useAuth';
import { useChat } from '../hooks/useChat';

const Dashboard = () => {
    const { user } = useSelector((state) => state.auth);
    const { handleGetMe } = useAuth();

    useEffect(() => {
        handleGetMe();
    }, []);
    
    const socket = useChat();

    console.log(user);

    return (
        <div>Dashboard</div>
    );
};

export default Dashboard;