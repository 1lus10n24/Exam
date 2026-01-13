const deadline = "2026-01-15";

document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector("#account-form"),
        name_error = document.querySelector("#name_error"),
        age_error = document.querySelector("#age_error"),
        email_error = document.querySelector("#email_error"),
        country_error = document.querySelector("#country_error"),
        all_errors = document.querySelectorAll(".error"),
        days = document.querySelector("#days"),
        hours = document.querySelector("#hours"),
        minutes = document.querySelector("#minutes"),
        seconds = document.querySelector("#seconds")

    form.addEventListener("submit", function(event) {
        clearErrors();

        if(!validation()) {
            event.preventDefault();
        }
    })

    function timeLeft(deadline) {
        let now = new Date();
        const left = Date.parse(deadline) - Date.parse(now);
        let seconds = Math.trunc((left / 1000) % 60);
        let minutes = Math.trunc((left / 1000 / 60) % 60);
        let hours = Math.trunc((left / 1000 / 60 / 60) % 24);
        let days = Math.trunc((left / 1000 / 60 / 60 / 24));

        if (left < 0) {
            days = 0;
            hours = 0;
            minutes = 0;
            seconds = 0;
        }

        return {
            total: left,
            days,
            hours,
            minutes,
            seconds
        }
    }

    let refresh = setInterval(timer, 1000);

    function timer() {
        days.textContent = timeLeft(deadline).days;
        hours.textContent = timeLeft(deadline).hours;
        minutes.textContent = timeLeft(deadline).minutes;
        seconds.textContent = timeLeft(deadline).seconds;

        if (timeLeft(deadline).total < 0) {
            clearInterval(refresh)
        }
    }

    function clearErrors() {
	    all_errors.forEach(e => {
			e.innerHTML = ""
		});
	}

    function validation(){
        let valid = true;

        if (form.fname.value === "") {
            valid = false;
            name_error.innerHTML = "Error, Please enter your name!";
        }

        if (form.age.value === "" || isNaN(form.age.value) || form.age.value < 0 || form.age.value > 130) {
            valid = false;
            age_error.innerHTML = "Error, Please enter your age, which must be greater than 0 and not exceed 130!";
        }

        if (form.email.value === "") {
            valid = false;
            email_error.innerHTML = "Error, Please enter your email address in the same format as on the placeholder!";
        }

        if (form.country.value === "") {
			valid = false;
			country_error.innerHTML = "Error, Please select the country where you live!";
	    }

        return valid;
    }

    timer()
})