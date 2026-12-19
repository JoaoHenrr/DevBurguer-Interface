import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';

const STORAGE_KEY = 'devburguer:userData';

const UserContext = createContext({});

const readStoredUser = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : null;
    } catch (error) {
        localStorage.removeItem(STORAGE_KEY);
        return null;
    }
};

export const UserProvider = ({ children }) => {
    const [userInfo, setUserInfo] = useState({});
    const [loading, setLoading] = useState(true);

    const putUserData = (data) => {
        setUserInfo(data);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    };

    const logout = () => {
        setUserInfo({});
        localStorage.removeItem(STORAGE_KEY);
    };

    useEffect(() => {
        const stored = readStoredUser();

        if (!stored?.token) {
            setLoading(false);
            return;
        }

        const validateSession = async () => {
            try {
                const { data } = await api.get('/sessions');
                const freshUser = { ...data, token: stored.token };
                setUserInfo(freshUser);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(freshUser));
            } catch (error) {
                if (error.response?.status === 401) {
                    logout();
                } else {
                    setUserInfo(stored);
                }
            } finally {
                setLoading(false);
            }
        };

        validateSession();
    }, []);

    return (
        <UserContext.Provider value={{ userInfo, loading, putUserData, logout }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);

    if (!context) {
        throw new Error('useUser must be a valid context');
    }

    return context;
};