const welcome = document.getElementById('welcome');
const message = document.getElementById('message');
const logoutButton = document.getElementById('logoutButton');
const adminContent = document.getElementById('adminContent');
const specialtyForm = document.getElementById('specialtyForm');
const specialtyId = document.getElementById('specialtyId');
const specialtyName = document.getElementById('specialtyName');
const specialtyDescription = document.getElementById('specialtyDescription');
const specialtyButton = document.getElementById('specialtyButton');
const resetSpecialtyButton = document.getElementById('resetSpecialtyButton');
const specialtiesList = document.getElementById('specialtiesList');

const loadAdmin = async () => {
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

        if (data.data.role !== 'admin') {
            alert('Access denied. Admins only.');
            window.location.href = 'home.html';
            return;
        }

        welcome.textContent = `Welcome, ${data.data.name}`;

        adminContent.classList.remove('d-none');

        logoutButton.disabled = false;
        loadSpecialties();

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

const loadSpecialties = async () => {

    specialtiesList.textContent = '';

    try {
        const response = await fetch(
            `${API}/api/specialties`,
            {
                credentials: 'include'
            }
        );

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message;
            return;
        }

        data.data.forEach(specialty => {

            const row = document.createElement('tr');

            const values = [
                specialty.id,
                specialty.name,
                specialty.description || '-'
            ];

            values.forEach(value => {
                const cell = document.createElement('td');
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actions = document.createElement('td');

            const editButton = document.createElement('button');

            editButton.textContent = 'Edit';

            editButton.className = 'btn btn-warning btn-sm';

            editButton.addEventListener('click', () => {
                editSpecialty(specialty);
            });

            actions.appendChild(editButton);

            row.appendChild(actions);

            specialtiesList.appendChild(row);
        });

    } catch (error) {
        message.textContent = 'Unable to connect to the server';
    }
};

const editSpecialty = (specialty) => {

    specialtyId.value = specialty.id;

    specialtyName.value = specialty.name;

    specialtyDescription.value = specialty.description || '';

    specialtyButton.textContent = 'Update Specialty';
};

const resetSpecialtyForm = () => {

    specialtyForm.reset();

    specialtyId.value = '';

    specialtyButton.textContent = 'Add Specialty';
};

resetSpecialtyButton.addEventListener('click', resetSpecialtyForm);

specialtyForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    message.textContent = '';

    const id = specialtyId.value;

    let url = `${API}/api/specialties`;

    let method = 'POST';

    if (id) {
        url = `${API}/api/specialties/${id}`;
        method = 'PUT';
    }

    try {
        const response = await fetch(url, {
            method: method,

            headers: {
                'Content-Type': 'application/json'
            },

            credentials: 'include',

            body: JSON.stringify({
                name: specialtyName.value.trim(),
                description: specialtyDescription.value.trim()
            })
        });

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

        resetSpecialtyForm();

        loadSpecialties();

    } catch (error) {
        message.textContent = 'Unable to connect to the server';
    }
});


loadAdmin();