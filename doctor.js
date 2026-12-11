const doctorContent = document.getElementById('doctorContent');
const doctorName = document.getElementById('doctorName');
const specialty = document.getElementById('specialty');
const bio = document.getElementById('bio');
const rating = document.getElementById('rating');

const clinicName = document.getElementById('clinicName');
const clinicAddress = document.getElementById('clinicAddress');
const clinicPhone = document.getElementById('clinicPhone');

const scheduleList = document.getElementById('scheduleList');
const date = document.getElementById('date');
const slot = document.getElementById('slot');
const checkSlots = document.getElementById('checkSlots');
const bookingForm = document.getElementById('bookingForm');
const bookButton = document.getElementById('bookButton');
const message = document.getElementById('message');

const params = new URLSearchParams(window.location.search);
const doctorId = params.get('id');

let doctorClinicId = null;

const days = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday'
];

const today = new Date();

date.min =
    today.getFullYear() + '-' +
    String(today.getMonth() + 1).padStart(2, '0') + '-' +
    String(today.getDate()).padStart(2, '0');


const checkAccess = async () => {
    const response = await fetch(`${API}/api/users/me`, {
        credentials: 'include'
    });

    if (response.status === 401 || response.status === 403) {
        window.location.href = 'login.html';
        return false;
    }

    if (!response.ok) {
        throw new Error('Unable to retrieve user profile');
    }

    const data = await response.json();

    if (data.data.role === 'admin') {
        window.location.href = 'admin.html';
        return false;
    }

    if (data.data.role !== 'patient') {
        message.textContent = 'Patients only';
        return false;
    }

    return true;
};


const loadDoctor = async () => {
    const response = await fetch(
        `${API}/api/doctors/${doctorId}`,
        {
            credentials: 'include'
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    const doctor = data.data;

    doctorName.textContent = doctor.name;
    specialty.textContent = 'Specialty: ' + doctor.specialty_name;
    bio.textContent = doctor.bio || 'No biography available';

    if (doctor.clinics.length === 0) {
        clinicName.textContent = 'No clinic assigned';
        checkSlots.disabled = true;
        return;
    }

    const clinic = doctor.clinics[0];

    doctorClinicId = clinic.doctor_clinic_id;

    clinicName.textContent = 'Clinic: ' + clinic.name;
    clinicAddress.textContent = 'Address: ' + clinic.address;
    clinicPhone.textContent = 'Phone: ' + (clinic.phone || 'Not available');
};


const loadRatings = async () => {
    const response = await fetch(
        `${API}/api/doctors/${doctorId}/ratings`,
        {
            credentials: 'include'
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    if (data.data.total_ratings === 0) {
        rating.textContent = 'No ratings yet';
    } else {
        rating.textContent =
            'Rating: ' + data.data.average_rating +
            '/5 (' + data.data.total_ratings + ' ratings)';
    }
};


const loadSchedules = async () => {
    const response = await fetch(`${API}/api/schedules`, {
        credentials: 'include'
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    let found = false;

    for (const schedule of data.data) {

        if (Number(schedule.doctor_clinic_id) === Number(doctorClinicId)) {

            found = true;

            const row = document.createElement('tr');

            const values = [
                days[schedule.day_of_week],
                schedule.start_time.slice(0, 5),
                schedule.end_time.slice(0, 5),
                schedule.slot_minutes + ' minutes'
            ];

            for (const value of values) {
                const cell = document.createElement('td');
                cell.textContent = value;
                row.appendChild(cell);
            }

            scheduleList.appendChild(row);
        }
    }

    if (!found) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');

        cell.colSpan = 4;
        cell.textContent = 'No working schedule available';

        row.appendChild(cell);
        scheduleList.appendChild(row);
    }
};


const resetSlots = () => {
    slot.innerHTML = '<option value="">Select a time</option>';
    bookButton.disabled = true;
};


checkSlots.addEventListener('click', async () => {

    message.textContent = '';
    resetSlots();

    if (!date.value) {
        message.textContent = 'Please select a date';
        return;
    }

    if (date.value < date.min) {
        message.textContent = 'Cannot select a past date';
        return;
    }

    if (!doctorClinicId) {
        message.textContent = 'No clinic assigned';
        return;
    }

    const selectedDate = date.value;

    checkSlots.disabled = true;

    try {
        const response = await fetch(
            `${API}/api/appointments/available?doctor_clinic_id=${doctorClinicId}&date=${selectedDate}`,
            {
                credentials: 'include'
            }
        );

        const data = await response.json();

        if (date.value !== selectedDate) {
            return;
        }

        if (!response.ok) {
            message.textContent = data.message;
            return;
        }

        if (data.data.length === 0) {
            message.textContent = 'No available slots for this date';
            return;
        }

        for (const item of data.data) {

            const option = document.createElement('option');

            option.value = item.start_time;
            option.textContent =
                item.start_time + ' - ' + item.end_time;

            slot.appendChild(option);
        }

    } catch (error) {
        message.textContent = 'Unable to connect to the server';
    } finally {
        checkSlots.disabled = false;
    }
});


date.addEventListener('change', () => {
    resetSlots();
    message.textContent = '';
});


slot.addEventListener('change', () => {
    bookButton.disabled = !slot.value;
});


bookingForm.addEventListener('submit', async (event) => {

    event.preventDefault();
    message.textContent = '';

    if (!date.value || !slot.value || !doctorClinicId) {
        message.textContent = 'Please select a date and time';
        return;
    }

    bookButton.disabled = true;
    checkSlots.disabled = true;
    date.disabled = true;
    slot.disabled = true;

    try {
        const response = await fetch(`${API}/api/appointments`, {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            credentials: 'include',

            body: JSON.stringify({
                doctor_clinic_id: doctorClinicId,
                appointment_date: date.value,
                start_time: slot.value
            })
        });

        const data = await response.json();

        if (response.status === 401) {
            window.location.href = 'login.html';
            return;
        }

        if (!response.ok) {
            message.textContent = data.message;

            if (response.status === 409) {
                resetSlots();
            }

            return;
        }

        alert(data.message);

        resetSlots();

    } catch (error) {
        message.textContent = 'Unable to connect to the server';
    } finally {
        checkSlots.disabled = false;
        date.disabled = false;
        slot.disabled = false;
        bookButton.disabled = !slot.value;
    }
});


const initialize = async () => {
    try {

        const allowed = await checkAccess();

        if (!allowed) {
            return;
        }

        if (!doctorId || !Number.isSafeInteger(Number(doctorId)) ||
            Number(doctorId) <= 0) {
            message.textContent = 'Invalid doctor ID';
            return;
        }

        await loadDoctor();
        await loadRatings();

        if (doctorClinicId) {
            await loadSchedules();
        }

        doctorContent.hidden = false;

    } catch (error) {
        message.textContent = error.message;
    }
};

initialize();