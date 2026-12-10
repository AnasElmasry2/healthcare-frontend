const welcome = document.getElementById('welcome');
const message = document.getElementById('message');
const logoutButton = document.getElementById('logoutButton');

const loadProfile = async () => {
    try {
        const response = await fetch(`${API}/api/users/me`, {
            credentials: 'include'
        });

        if (response.status === 401) {
            window.location.href = 'login.html';
            return;
        }

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message;
            return;
        }

        if (data.data.role === 'admin') {
            window.location.href = 'admin.html';
            return;
        }

        welcome.textContent = `Welcome, ${data.data.name}`;

    } catch (error) {
        message.textContent = 'Unable to connect to the server';
    }
};

logoutButton.addEventListener('click', async () => {
    try {
        const response = await fetch(`${API}/api/auth/logout`, {
            method: 'POST',
            credentials: 'include'
        });

        if (response.ok || response.status === 401) {
            window.location.href = 'login.html';
        } else {
            message.textContent = 'Logout failed';
        }

    } catch (error) {
        message.textContent = 'Unable to connect to the server';
    }
});

loadProfile();