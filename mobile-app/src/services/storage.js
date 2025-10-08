// This file provides utility functions for managing local storage in the mobile app.

const STORAGE_KEY = 'webDevMasteryData';

// Save data to local storage
export const saveToStorage = (data) => {
    try {
        const serializedData = JSON.stringify(data);
        localStorage.setItem(STORAGE_KEY, serializedData);
    } catch (error) {
        console.error("Error saving data to storage", error);
    }
};

// Load data from local storage
export const loadFromStorage = () => {
    try {
        const serializedData = localStorage.getItem(STORAGE_KEY);
        if (serializedData === null) {
            return undefined;
        }
        return JSON.parse(serializedData);
    } catch (error) {
        console.error("Error loading data from storage", error);
        return undefined;
    }
};

// Clear data from local storage
export const clearStorage = () => {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error("Error clearing data from storage", error);
    }
};