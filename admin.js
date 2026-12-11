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
const clinicForm = document.getElementById('clinicForm');
const clinicId = document.getElementById('clinicId');
const clinicName = document.getElementById('clinicName');
const clinicAddress = document.getElementById('clinicAddress');
const clinicPhone = document.getElementById('clinicPhone');
const clinicButton = document.getElementById('clinicButton');
const resetClinicButton = document.getElementById('resetClinicButton');
const clinicsList = document.getElementById('clinicsList');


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
        loadClinics(); 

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

const loadClinics = async () => {

    clinicsList.textContent = '';

    try {
        const response = await fetch(
            `${API}/api/clinics`,
            {
                credentials: 'include'
            }
        );

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message;
            return;
        }

        data.data.forEach(clinic => {

            const row = document.createElement('tr');

            const values = [
                clinic.id,
                clinic.name,
                clinic.address,
                clinic.phone || '-'
            ];

            values.forEach(value => {
                const cell = document.createElement('td');
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actions = document.createElement('td');

            const editButton = document.createElement('button');

            editButton.textContent = 'Edit';

            editButton.className =
                'btn btn-warning btn-sm me-2';

            editButton.addEventListener('click', () => {
                editClinic(clinic);
            });

            const deactivateButton =
                document.createElement('button');

            deactivateButton.textContent = 'Deactivate';

            deactivateButton.className =
                'btn btn-danger btn-sm';

            deactivateButton.addEventListener('click', () => {
                deactivateClinic(clinic.id);
            });

            actions.appendChild(editButton);
            actions.appendChild(deactivateButton);

            row.appendChild(actions);

            clinicsList.appendChild(row);
        });

    } catch (error) {
        message.textContent =
            'Unable to connect to the server';
    }
};

const editClinic = (clinic) => {

    clinicId.value = clinic.id;

    clinicName.value = clinic.name;

    clinicAddress.value = clinic.address;

    clinicPhone.value = clinic.phone || '';

    clinicButton.textContent = 'Update Clinic';
};

const resetClinicForm = () => {

    clinicForm.reset();

    clinicId.value = '';

    clinicButton.textContent = 'Add Clinic';
};

resetClinicButton.addEventListener('click', resetClinicForm);

clinicForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    message.textContent = '';

    const id = clinicId.value;

    let url = `${API}/api/clinics`;

    let method = 'POST';

    if (id) {
        url = `${API}/api/clinics/${id}`;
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
                name: clinicName.value.trim(),
                address: clinicAddress.value.trim(),
                phone: clinicPhone.value.trim()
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

        resetClinicForm();

        loadClinics();

    } catch (error) {
        message.textContent =
            'Unable to connect to the server';
    }
});

const deactivateClinic = async (id) => {

    message.textContent = '';

    const confirmed = confirm(
        'Are you sure you want to deactivate this clinic?'
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(
            `${API}/api/clinics/${id}`,
            {
                method: 'DELETE',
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

        alert(data.message);

        resetClinicForm();

        loadClinics();

    } catch (error) {
        message.textContent =
            'Unable to connect to the server';
    }
};

loadAdmin();