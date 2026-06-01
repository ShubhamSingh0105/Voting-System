const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

const loginForm = document.getElementById("loginForm");

const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");

const loader = document.getElementById("loader");
const btnText = document.getElementById("btnText");

/* Password Visibility */

togglePassword.addEventListener("click", () => {

    const type =
        passwordInput.getAttribute("type") === "password"
        ? "text"
        : "password";

    passwordInput.setAttribute("type", type);

    togglePassword.innerHTML =
        type === "password"
        ? '<i class="fa-solid fa-eye"></i>'
        : '<i class="fa-solid fa-eye-slash"></i>';
});

/* Password Strength */

passwordInput.addEventListener("input", () => {

    const password = passwordInput.value;

    let strength = 0;

    if(password.length >= 8) strength++;
    if(/[A-Z]/.test(password)) strength++;
    if(/[0-9]/.test(password)) strength++;
    if(/[^A-Za-z0-9]/.test(password)) strength++;

    switch(strength){

        case 1:
            strengthFill.style.width = "25%";
            strengthFill.style.background = "#ef4444";
            strengthText.textContent = "Weak Password";
            break;

        case 2:
            strengthFill.style.width = "50%";
            strengthFill.style.background = "#f59e0b";
            strengthText.textContent = "Medium Password";
            break;

        case 3:
            strengthFill.style.width = "75%";
            strengthFill.style.background = "#3b82f6";
            strengthText.textContent = "Strong Password";
            break;

        case 4:
            strengthFill.style.width = "100%";
            strengthFill.style.background = "#22c55e";
            strengthText.textContent = "Very Strong Password";
            break;

        default:
            strengthFill.style.width = "0";
            strengthText.textContent = "Password Strength";
    }
});

/* =========================
   LOGIN API
========================= */

loginForm.addEventListener(
    "submit",
    async (e) => {

        e.preventDefault();

        const voterId =
        document
        .getElementById("voterId")
        .value
        .trim()
        .toUpperCase();

        const password =
        passwordInput.value.trim();

        if(!voterId || !password){

            alert(
                "Please fill all fields."
            );

            return;
        }

        btnText.style.display = "none";
        loader.style.display = "inline-block";

        try{

            const response =
            await fetch(

                "http://localhost:5000/api/auth/login",

                {

                    method:"POST",

                    headers:{
                        "Content-Type":
                        "application/json"
                    },

                    body:JSON.stringify({

                        voter_id:voterId,

                        password:password

                    })

                }

            );

            const data =
            await response.json();

            if(data.success){

                localStorage.setItem(
                    "voter_id",
                    voterId
                );

                localStorage.setItem(
                    "voter_name",
                    data.voter.full_name
                );
                localStorage.setItem(
                    "voterData",
                    JSON.stringify(data.voter)
                );

                const otpResponse =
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

                const otpData =
                await otpResponse.json();

                localStorage.setItem(

                    "otp",

                    otpData.otp

                );

                alert(

                    "OTP Generated: " +

                    otpData.otp +

                    "\n\n(For Demo Project)"

                );

                window.location.href =
                "otp-verification.html";

            }

            else{

                alert(
                    data.message
                );

            }

        }

        catch(error){

            console.error(error);

            alert(
                "Server Error"
            );

        }

        finally{

            btnText.style.display =
            "inline";

            loader.style.display =
            "none";

        }

    }
);

/* =========================
   FORGOT PASSWORD
========================= */

const forgotBtn =
document.getElementById(
    "forgotPasswordBtn"
);

const forgotModal =
document.getElementById(
    "forgotPasswordModal"
);

const sendOtpBtn =
document.getElementById(
    "sendOtpBtn"
);

if(forgotBtn){

    forgotBtn.addEventListener(
        "click",
        (e) => {

            e.preventDefault();

            forgotModal.classList.add(
                "show"
            );

        }
    );

}

if(sendOtpBtn){

    sendOtpBtn.addEventListener(
        "click",
        () => {

            const voterId =
            document.getElementById(
                "resetVoterId"
            ).value;

            if(voterId === ""){

                alert(
                    "Please enter Voter ID"
                );

                return;
            }

            localStorage.setItem(
                "reset_voter_id",
                voterId
            );

            window.location.href =
            "reset-password.html";

        }
    );

}

window.addEventListener(
    "click",
    (e) => {

        if(e.target === forgotModal){

            forgotModal.classList.remove(
                "show"
            );

        }

    }
);