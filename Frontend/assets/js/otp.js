/* =========================
   OTP INPUT AUTO MOVE
========================= */

const otpInputs =
document.querySelectorAll(".otp-input");

otpInputs.forEach((input, index) => {

    input.addEventListener("input", () => {

        if (
            input.value.length === 1 &&
            index < otpInputs.length - 1
        ) {

            otpInputs[index + 1].focus();

        }

    });

    input.addEventListener("keydown", (e) => {

        if (
            e.key === "Backspace" &&
            input.value === "" &&
            index > 0
        ) {

            otpInputs[index - 1].focus();

        }

    });

});

/* =========================
   TIMER
========================= */

let time = 60;

const timer =
document.getElementById("timer");

const resendBtn =
document.getElementById("resendBtn");

const countdown = setInterval(() => {

    time--;

    timer.textContent =
    `00:${time.toString().padStart(2,"0")}`;

    if(time <= 0){

        clearInterval(countdown);

        timer.textContent =
        "Expired";

        resendBtn.disabled = false;

        resendBtn.classList.add("active");

    }

}, 1000);

/* =========================
   RESEND OTP
========================= */

resendBtn.addEventListener(

    "click",

    async () => {

        const voterId =
        localStorage.getItem(
            "voter_id"
        );

        try{

            const response =
            await fetch(

                "http://localhost:5000/api/auth/send-otp",

                {

                    method:"POST",

                    headers:{
                        "Content-Type":
                        "application/json"
                    },

                    body:JSON.stringify({

                        voter_id:voterId

                    })

                }

            );

            const data =
            await response.json();

            alert(

                "New OTP Generated: " +

                data.otp

            );

            location.reload();

        }

        catch(error){

            console.error(error);

            alert(
                "Failed To Send OTP"
            );

        }

    }

);

/* =========================
   VERIFY OTP FROM DATABASE
========================= */

const verifyBtn =
document.getElementById("verifyBtn");

const otpMessage =
document.getElementById("otpMessage");

verifyBtn.addEventListener(

    "click",

    async () => {

        let otp = "";

        otpInputs.forEach(input => {

            otp += input.value;

        });

        if(otp.length !== 6){

            otpMessage.className =
            "otp-message error";

            otpMessage.innerHTML =
            "Please enter a valid 6-digit OTP.";

            return;

        }

        const voterId =
        localStorage.getItem(
            "voter_id"
        );

        try{

            const response =
            await fetch(

                "http://localhost:5000/api/auth/verify-otp",

                {

                    method:"POST",

                    headers:{
                        "Content-Type":
                        "application/json"
                    },

                    body:JSON.stringify({

                        voter_id:voterId,

                        otp:otp

                    })

                }

            );

            const data =
            await response.json();

            if(data.success){

                otpMessage.className =
                "otp-message success";

                otpMessage.innerHTML =
                "✓ OTP Verification Successful";

                verifyBtn.innerHTML =
                "Verified Successfully";

                verifyBtn.style.background =
                "#16a34a";

                setTimeout(() => {

                    window.location.href =
                    "dashboard.html";

                }, 1500);

            }

            else{

                otpMessage.className =
                "otp-message error";

                otpMessage.innerHTML =
                data.message;

            }

        }

        catch(error){

            console.error(error);

            otpMessage.className =
            "otp-message error";

            otpMessage.innerHTML =
            "Server Error";

        }

    }

);