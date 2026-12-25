export const apiFetch = async (url, options = {}) => {

    let access = localStorage.getItem('access');
    const refresh = localStorage.getItem('refresh');

    const makeRequest = (token) => {
        return fetch(url, {
            ...options,
            headers: {
                ...options.headers,
                Authorization: `Bearer ${token}`
            }
        });
    };

    let response = await makeRequest(access);

    // If access token expired, refresh it
    if (response.status === 401 && refresh) {

        const refreshResponse = await fetch('/api/token/refresh/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                refresh: refresh
            })
        });

        const refreshData = await refreshResponse.json();

        if (refreshResponse.ok) {

            localStorage.setItem('access', refreshData.access);

            if (refreshData.refresh) {
                localStorage.setItem('refresh', refreshData.refresh);
            }

            access = refreshData.access;

            response = await makeRequest(access);

        } else {

            localStorage.removeItem('access');
            localStorage.removeItem('refresh');
            localStorage.removeItem('role');
            localStorage.removeItem('username');

            window.location.href = '/';
        }
    }

    return response;
};