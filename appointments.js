const appointmentsList =
    document.getElementById('appointmentsList');

const message =
    document.getElementById('message');

const loadAppointments = async () => {

    message.textContent = '';
    appointmentsList.textContent = '';

    try {
        const response = await fetch(
            `${API}/api/appointments/my`,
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

        if (data.data.length === 0) {
            message.textContent = 'No appointments found';
            return;
        }

        data.data.forEach(appointment => {

            const row = document.createElement('tr');

            const appointmentDate =
                new Date(appointment.appointment_date)
                .toLocaleDateString('en-GB', {
                    timeZone: 'Africa/Cairo'
                });

            const values = [
                appointment.doctor_name,
                appointment.clinic_name,
                appointmentDate,
                appointment.start_time.slice(0, 5),
                appointment.end_time.slice(0, 5),
                appointment.status
            ];

            values.forEach(value => {
                const cell = document.createElement('td');
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actions = document.createElement('td');

            const dateParts = appointmentDate.split('/');

            const bookingTime = new Date(
                dateParts[2] + '-' +
                dateParts[1] + '-' +
                dateParts[0] + 'T' +
                appointment.start_time
            );

            const endTime = new Date(
                dateParts[2] + '-' +
                dateParts[1] + '-' +
                dateParts[0] + 'T' +
                appointment.end_time
            );

            if (appointment.status === 'booked' &&
                bookingTime > new Date()) {

                const cancelButton =
                    document.createElement('button');

                cancelButton.textContent = 'Cancel';

                cancelButton.className =
                    'btn btn-danger btn-sm';

                cancelButton.addEventListener('click', () => {
                    cancelAppointment(appointment.id);
                });

                actions.appendChild(cancelButton);

            } else if (appointment.status === 'completed' &&
           appointment.rating_id !== null) {

             actions.textContent =
            'Your rating: ' + appointment.rating_stars + '/5';

             actions.className = 'text-success';

            } else if (appointment.status === 'completed' &&
           endTime <= new Date()) {
           const ratingSelect =
           document.createElement('select');

                ratingSelect.className =
                    'form-select form-select-sm mb-2';

                const defaultOption =
                    document.createElement('option');

                defaultOption.value = '';
                defaultOption.textContent = 'Select rating';

                ratingSelect.appendChild(defaultOption);

                for (let i = 1; i <= 5; i++) {

                    const option =
                        document.createElement('option');

                    option.value = i;
                    option.textContent = i + ' / 5';

                    ratingSelect.appendChild(option);
                }

                const ratingButton =
                    document.createElement('button');

                ratingButton.textContent = 'Submit Rating';

                ratingButton.className =
                    'btn btn-success btn-sm';

                ratingButton.addEventListener('click', () => {
                    submitRating(
                        appointment.id,
                        Number(ratingSelect.value)
                    );
                });

                actions.appendChild(ratingSelect);
                actions.appendChild(ratingButton);

            } else {
                actions.textContent = '-';
            }

            row.appendChild(actions);

            appointmentsList.appendChild(row);
        });

    } catch (error) {
        message.textContent =
            'Unable to connect to the server';
    }
};

const cancelAppointment = async (id) => {

    const confirmed = confirm(
        'Are you sure you want to cancel this appointment?'
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(
            `${API}/api/appointments/${id}/cancel`,
            {
                method: 'PUT',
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

        loadAppointments();

    } catch (error) {
        message.textContent =
            'Unable to connect to the server';
    }
};

const submitRating = async (appointmentId, stars) => {

    message.textContent = '';

    if (!Number.isInteger(stars) ||
        stars < 1 || stars > 5) {

        message.textContent =
            'Please select a rating from 1 to 5';

        return;
    }

    try {
        const response = await fetch(
            `${API}/api/ratings`,
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                credentials: 'include',

                body: JSON.stringify({
                    appointment_id: appointmentId,
                    stars: stars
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

        loadAppointments();

    } catch (error) {
        message.textContent =
            'Unable to connect to the server';
    }
};

loadAppointments();