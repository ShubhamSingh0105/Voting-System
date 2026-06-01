const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.dataset.target;
        const count = +counter.innerText;

        const increment = target / 100;

        if (count < target) {

            counter.innerText =
            Math.ceil(count + increment);

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

        }
    };

    updateCounter();

});


/* =========================
   LEARN MORE MODAL
========================= */

const learnBtn =
document.getElementById("learnMoreBtn");

const modal =
document.getElementById("learnMoreModal");

const closeBtn =
document.getElementById("closeInfo");

if(learnBtn && modal && closeBtn){

    learnBtn.addEventListener("click", () => {

        modal.classList.add("show");

    });

    closeBtn.addEventListener("click", () => {

        modal.classList.remove("show");

    });

    window.addEventListener("click", (e) => {

        if(e.target === modal){

            modal.classList.remove("show");

        }

    });

}

/* =========================
   ELIGIBILITY CHECK
========================= */

const castVoteBtn =
document.getElementById("castVoteBtn");

const eligibilityModal =
document.getElementById("eligibilityModal");

const closeEligibility =
document.getElementById("closeEligibility");

const verifyBtn =
document.getElementById("verifyEligibilityBtn");

const messageBox =
document.getElementById("eligibilityMessage");

/* Open Modal */

if(castVoteBtn){

    castVoteBtn.addEventListener("click", () => {

        eligibilityModal.classList.add("show");

        messageBox.innerHTML = "";

        document.getElementById(
            "voterEligibilityId"
        ).value = "";

    });

}

/* Close Modal */

if(closeEligibility){

    closeEligibility.addEventListener("click", () => {

        eligibilityModal.classList.remove("show");

    });

}

/* Verify From Database */

if(verifyBtn){

    verifyBtn.addEventListener(
        "click",
        async () => {

            const voterId =
            document
            .getElementById(
                "voterEligibilityId"
            )
            .value
            .trim()
            .toUpperCase();

            if(voterId === ""){

                messageBox.innerHTML =

                `<span class="error-message">

                    ❌ Please enter Voter ID

                </span>`;

                return;
            }

            try{

                const response =
                await fetch(

                    "http://localhost:5000/api/auth/check-eligibility",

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

                if(data.eligible){

                    localStorage.setItem(
                        "voter_id",
                        voterId
                    );

                    messageBox.innerHTML =

                    `<span class="success-message">

                        ✅ Eligible To Vote

                        <br>

                        Redirecting To Login...

                    </span>`;

                    setTimeout(() => {

                        window.location.href =
                        "login.html";

                    }, 2000);

                }

                else{

                    messageBox.innerHTML =

                    `<span class="error-message">

                        ❌ Voter ID Not Found

                        <br>

                        Please contact the
                        Election Office.

                    </span>`;

                }

            }

            catch(error){

                console.error(error);

                messageBox.innerHTML =

                `<span class="error-message">

                    ❌ Server Error

                </span>`;

            }

        }

    );

}

/* Click Outside To Close */

window.addEventListener("click", (e) => {

    if(e.target === eligibilityModal){

        eligibilityModal.classList.remove("show");

    }

});