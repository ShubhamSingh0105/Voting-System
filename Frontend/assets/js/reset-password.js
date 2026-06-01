const form =
document.getElementById(
    "resetPasswordForm"
);

form.addEventListener(
    "submit",
    async (e) => {

        e.preventDefault();

        const password =
        document.getElementById(
            "newPassword"
        ).value;

        const confirmPassword =
        document.getElementById(
            "confirmPassword"
        ).value;

        if(password !== confirmPassword){

            alert(
                "Passwords do not match"
            );

            return;
        }

        const voterId =
        localStorage.getItem(
            "reset_voter_id"
        );

        const response =
        await fetch(

            "http://localhost:5000/api/password/reset-password",

            {

                method:"POST",

                headers:{
                    "Content-Type":
                    "application/json"
                },

                body:JSON.stringify({

                    voter_id:voterId,

                    newPassword:password

                })

            }

        );

        const data =
        await response.json();

        if(data.success){

            alert(
                "Password Reset Successful"
            );

            window.location.href =
            "login.html";

        }

    }
);