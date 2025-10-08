// This file contains the solution for fetching data using the Fetch API in JavaScript.

const fetchData = async (url) => {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
    }
};

// Example usage
const apiUrl = 'https://api.example.com/data';
fetchData(apiUrl).then(data => {
    if (data) {
        console.log('Fetched data:', data);
    }
});