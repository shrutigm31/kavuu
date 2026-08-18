document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // ADD BIRTHDAY DATE HERE
    // Format: YYYY-MM-DD
    // =====================================

    const correctBirthday = "2000-08-18";


    const birthdayInput = document.getElementById("birthday");
    const verifyBtn = document.getElementById("verifyBtn");
    const message = document.getElementById("message");


    verifyBtn.addEventListener("click", function () {

        const enteredBirthday = birthdayInput.value;


        // Check if date is entered
        if (enteredBirthday === "") {

            message.textContent = "Please enter the birthday date 🎂";
            message.style.color = "red";

            return;
        }


        // Check birthday
        if (enteredBirthday === correctBirthday) {

            message.textContent = "Correct Birthday! 🎉❤️";
            message.style.color = "green";

            verifyBtn.textContent = "Opening Surprise... 🎁";
            verifyBtn.disabled = true;


            // Open surprise page
            setTimeout(function () {

                window.location.href = "surprise.html";

            }, 1000);


        } else {

            message.textContent = "Oops! Wrong Birthday 😢💔";
            message.style.color = "red";

        }

    });

});