// This file contains the authentication service for the mobile app, handling user login, signup, and token management.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../utils/constants';

// Function to handle user login
export const login = async (email, password) => {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            throw new Error('Login failed');
        }

        const data = await response.json();
        await AsyncStorage.setItem('token', data.token);
        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

// Function to handle user signup
export const signup = async (email, password) => {
    try {
        const response = await fetch(`${API_URL}/auth/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            throw new Error('Signup failed');
        }

        const data = await response.json();
        await AsyncStorage.setItem('token', data.token);
        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

// Function to logout the user
export const logout = async () => {
    try {
        await AsyncStorage.removeItem('token');
    } catch (error) {
        console.error('Logout failed', error);
    }
};

// Function to check if the user is authenticated
export const isAuthenticated = async () => {
    const token = await AsyncStorage.getItem('token');
    return token !== null;
};