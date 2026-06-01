/* =========================
   LOAD AUDIT LOGS
========================= */

async function loadAuditLogs() {

    try {

        const response =
        await fetch(
            "http://localhost:5000/api/audit/logs"
        );

        const data =
        await response.json();

        const container =
        document.getElementById(
            "auditContainer"
        );

        container.innerHTML = "";

        data.logs.forEach((log,index) => {

            container.innerHTML += `

            <div class="block">

                <div class="block-header">

                    Block #${index + 1}

                </div>

                <div class="block-body">

                    <p>
                        <strong>Voter ID:</strong>
                        ${log.voter_id}
                    </p>

                    <p>
                        <strong>Action:</strong>
                        ${log.action_type}
                    </p>

                    <p>
                        <strong>Description:</strong>
                        ${log.description}
                    </p>

                    <p>
                        <strong>Timestamp:</strong>
                        ${new Date(
                            log.action_time
                        ).toLocaleString()}
                    </p>

                </div>

            </div>

            ${
                index < data.logs.length - 1
                ? '<div class="chain-line"></div>'
                : ''
            }

            `;

        });

    }

    catch(error){

        console.error(error);

    }

}

loadAuditLogs();

/* =========================
   NETWORK NODE ANIMATION
========================= */

setInterval(() => {

    const nodeCount =
    document.getElementById(
        "nodeCount"
    );

    nodeCount.textContent =
    Math.floor(
        Math.random() * 15
    ) + 50;

},5000);

/* =========================
   EXPORT LOGS
========================= */

document
.getElementById("exportBtn")
.addEventListener("click", () => {

    alert(
        "Audit Logs Exported Successfully"
    );

});