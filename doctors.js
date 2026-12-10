const searchForm = document.getElementById('searchForm');
const specialty = document.getElementById('specialty');
const clinic = document.getElementById('clinic');
const doctorsList = document.getElementById('doctorsList');
const message = document.getElementById('message');

const loadSpecialties = async () => {
    const response = await fetch(`${API}/api/specialties`, {
        credentials: 'include'
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    data.data.forEach(item => {
        const option = document.createElement('option');
        option.value = item.id;
        option.textContent = item.name;
        specialty.appendChild(option);
    });
};

const loadClinics = async () => {
    const response = await fetch(`${API}/api/clinics`, {
        credentials: 'include'
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    data.data.forEach(item => {
        const option = document.createElement('option');
        option.value = item.id;
        option.textContent = item.name;
        clinic.appendChild(option);
    });
};

const loadDoctors = async () => {
    message.textContent = '';
    doctorsList.innerHTML = '';

    const params = new URLSearchParams();

    if (specialty.value) {
        params.append('specialtyId', specialty.value);
    }

    if (clinic.value) {
        params.append('clinicId', clinic.value);
    }

    try {
        const response = await fetch(
            `${API}/api/doctors?${params.toString()}`,
            {
                credentials: 'include'
            }
        );

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message;
            return;
        }

        if (data.data.length === 0) {
            message.textContent = 'No doctors found';
            return;
        }

        data.data.forEach(doctor => {
            doctorsList.innerHTML += `
                <div class="col-md-4 mb-3">
                    <div class="card h-100">
                        <div class="card-body">
                            <h4>${esc(doctor.name)}</h4>
                            <p>Specialty: ${esc(doctor.specialty_name)}</p>
                            <p>${esc(doctor.bio || 'No biography available')}</p>
                            <a href="doctor.html?id=${Number(doctor.id)}"
                               class="btn btn-primary">
                                View Doctor
                            </a>
                        </div>
                    </div>
                </div>
            `;
        });

    } catch (error) {
        message.textContent = 'Unable to connect to the server';
    }
};

searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    loadDoctors();
});

const initializePage = async () => {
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

        await loadSpecialties();
        await loadClinics();
        await loadDoctors();

    } catch (error) {
        message.textContent = 'Unable to load page information';
    }
};

initializePage();