// This file contains tests for the API utility functions used in the frontend application.

import { fetchData, postData } from '../../src/utils/api';

describe('API Utility Functions', () => {
  beforeEach(() => {
    // Mock the fetch function before each test
    global.fetch = jest.fn();
  });

  afterEach(() => {
    // Clear the mock after each test
    jest.clearAllMocks();
  });

  test('fetchData should call fetch with the correct URL', async () => {
    const url = 'https://api.example.com/data';
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: 'some data' }),
    });

    const data = await fetchData(url);
    expect(fetch).toHaveBeenCalledWith(url);
    expect(data).toEqual({ data: 'some data' });
  });

  test('fetchData should throw an error if the response is not ok', async () => {
    const url = 'https://api.example.com/data';
    fetch.mockResolvedValueOnce({ ok: false });

    await expect(fetchData(url)).rejects.toThrow('Network response was not ok');
  });

  test('postData should call fetch with the correct URL and body', async () => {
    const url = 'https://api.example.com/data';
    const body = { key: 'value' };
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    });

    const response = await postData(url, body);
    expect(fetch).toHaveBeenCalledWith(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    expect(response).toEqual({ success: true });
  });

  test('postData should throw an error if the response is not ok', async () => {
    const url = 'https://api.example.com/data';
    const body = { key: 'value' };
    fetch.mockResolvedValueOnce({ ok: false });

    await expect(postData(url, body)).rejects.toThrow('Network response was not ok');
  });
});