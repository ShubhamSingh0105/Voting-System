/* =========================
   DASHBOARD V5
========================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       LOAD DASHBOARD STATS
    ========================= */

    loadDashboardStats();

    /* =========================
       SHOW LOGGED IN USER
    ========================= */

    const voterData = JSON.parse(
        localStorage.getItem("voterData")
    );

    if(voterData){

        const profileName =
        document.getElementById("profileName");

        const voterFullName =
        document.getElementById("voterFullName");

        const voterIdText =
        document.getElementById("voterIdText");

        const profileAvatar =
        document.getElementById("profileAvatar");

        const voterRegion =
        document.getElementById("voterRegion");

        if(profileName)
            profileName.innerText =
            voterData.full_name;

        if(voterFullName)
            voterFullName.innerText =
            voterData.full_name;

        if(voterIdText)
            voterIdText.innerText =
            voterData.voter_id;

        if(voterRegion)
            voterRegion.innerText =
            voterData.region || "India";

        if(profileAvatar){

            const initials =
            voterData.full_name
            .split(" ")
            .map(word => word[0])
            .join("")
            .substring(0,2);

            profileAvatar.innerText =
            initials.toUpperCase();
        }
    }

    /* =========================
       VOTING SYSTEM
    ========================= */

    const voteButtons =
    document.querySelectorAll(".vote-btn");

    const voteModal =
    document.getElementById("voteModal");

    const successModal =
    document.getElementById("successModal");

    const cancelVote =
    document.getElementById("cancelVote");

    const confirmVote =
    document.getElementById("confirmVote");

    let selectedCandidate = null;

    voteButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedCandidate = button;

            voteModal.classList.add("show");

        });

    });

    cancelVote.addEventListener("click", () => {

        voteModal.classList.remove("show");

    });

    voteModal.addEventListener("click", (e) => {

        if(e.target === voteModal){

            voteModal.classList.remove("show");

        }

    });

    confirmVote.addEventListener(

        "click",

        async () => {

            const voterId =
            localStorage.getItem(
                "voter_id"
            );

            if(!voterId){

                alert(
                    "Please Login First"
                );

                window.location.href =
                "login.html";

                return;
            }

            const candidateId =
            selectedCandidate.getAttribute(
                "data-candidate"
            );

            try{

                const response =
                await fetch(

                    "http://localhost:5000/api/vote/cast-vote",

                    {

                        method:"POST",

                        headers:{
                            "Content-Type":
                            "application/json"
                        },

                        body:JSON.stringify({

                            voter_id:voterId,

                            candidate_id:candidateId

                        })

                    }

                );

                const data =
                await response.json();

                if(data.success){

                    voteModal.classList.remove(
                        "show"
                    );

                    successModal.classList.add(
                        "show"
                    );

                    voteButtons.forEach(button => {

                        button.disabled =
                        true;

                        button.textContent =
                        "Vote Locked";

                        button.style.opacity =
                        "0.8";

                    });

                    selectedCandidate.textContent =
                    "Voted ✓";

                    selectedCandidate.style.background =
                    "#16a34a";

                    setTimeout(() => {

                        successModal.classList.remove(
                            "show"
                        );

                    },2500);

                    loadDashboardStats();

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

        }

    );

    successModal.addEventListener(

        "click",

        (e) => {

            if(
                e.target === successModal
            ){

                successModal.classList.remove(
                    "show"
                );

            }

        }

    );
    
    const logoutBtn =
    document.getElementById("logoutBtn");

    if(logoutBtn){

        logoutBtn.addEventListener(
            "click",
            () => {

                localStorage.removeItem(
                    "voter_id"
                );

                localStorage.removeItem(
                    "voter_name"
                );

                localStorage.removeItem(
                    "voterData"
                );

                alert(
                    "Logged Out Successfully"
                );

                window.location.href =
                "login.html";

            }
        );

    }

});

/* =========================
   DASHBOARD LIVE STATS
========================= */

async function loadDashboardStats(){

    try{

        const response =
        await fetch(
            "http://localhost:5000/api/dashboard/stats"
        );

        const data =
        await response.json();

        console.log(data);

        if(data.success){

            document.getElementById(
                "registeredVoters"
            ).innerText =
            data.stats.totalVoters;

            document.getElementById(
                "totalVotesCast"
            ).innerText =
            data.stats.totalVotes;

            document.getElementById(
                "turnoutRate"
            ).innerText =
            data.stats.turnout + "%";

        }

    }

    catch(error){

        console.error(
            "Dashboard Error:",
            error
        );

    }

}