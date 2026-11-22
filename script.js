function calculateAge() {

    let birthdate = document.getElementById("birthdate").value;

    if (birthdate === "") {

        document.getElementById("result").innerHTML =

            "Please enter your date of birth.";

        return;

    }

    let today = new Date();

    let birthDate = new Date(birthdate);

    if (birthDate > today) {

        document.getElementById("result").innerHTML =

            "Please enter a valid date of birth.";

        return;

    }

    let age = today.getFullYear() - birthDate.getFullYear();

    let month = today.getMonth() - birthDate.getMonth();

    if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {

        age--;

    }

    document.getElementById("result").innerHTML =

        "Your age is " + age + " years old.";

}