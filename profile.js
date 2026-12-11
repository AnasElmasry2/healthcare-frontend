const profileForm =
    document.getElementById('profileForm');

const userId = document.getElementById('userId');
const name = document.getElementById('name');
const email = document.getElementById('email');
const role = document.getElementById('role');
const createdAt = document.getElementById('createdAt');
const message = document.getElementById('message');

const loadProfile = async () => {

    message.textContent = '';

    try {
        const response = await fetch(
            `${API}/api/users/me`,
            {
                credentials: 'include'
            }
        );

        const data = await response.json();

        if (response.status === 401) {
            window.location.href = 'login.html';
            return;
        }

        if (!response.ok) {
            message.textContent = data.message;
            return;
        }

        const user = data.data;

        userId.value = user.id;
        name.value = user.name;
        email.value = user.email;
        role.value = user.role;

        createdAt.value =
            new Date(user.created_at)
            .toLocaleDateString('en-GB', {
                timeZone: 'Africa/Cairo'
            });

    } catch (error) {
        message.textContent =
            'Unable to connect to the server';
    }
};

profileForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    message.textContent = '';

    try {
        const response = await fetch(
            `${API}/api/users/me`,
            {
                method: 'PUT',

                headers: {
                    'Content-Type': 'application/json'
                },

                credentials: 'include',

                body: JSON.stringify({
                    name: name.value.trim(),
                    email: email.value.trim()
                })
            }
        );

        const data = await response.json();

        if (response.status === 401) {
            window.location.href = 'login.html';
            return;
        }

        if (!response.ok) {
            message.textContent = data.message;
            return;
        }

        alert(data.message);

        loadProfile();

    } catch (error) {
        message.textContent =
            'Unable to connect to the server';
    }
});

loadProfile(); 