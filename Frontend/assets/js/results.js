let barChart;
let doughnutChart;

async function loadResults(){

    try{

        const response =
        await fetch(
            "http://localhost:5000/api/results"
        );

        const data =
        await response.json();

        const bjpVotes =
        Number(data[0]?.votes || 0);

        const congressVotes =
        Number(data[1]?.votes || 0);

        const tmcVotes =
        Number(data[2]?.votes || 0);

        const totalVotes =
        bjpVotes +
        congressVotes +
        tmcVotes;

        document.getElementById(
            "totalVotes"
        ).innerText =
        totalVotes;

        const percentages = [

            totalVotes
            ? ((bjpVotes/totalVotes)*100)
              .toFixed(1)
            : 0,

            totalVotes
            ? ((congressVotes/totalVotes)*100)
              .toFixed(1)
            : 0,

            totalVotes
            ? ((tmcVotes/totalVotes)*100)
              .toFixed(1)
            : 0

        ];
        document.getElementById(
            "bjpPercent"
        ).innerText =
        percentages[0] + "%";

        document.getElementById(
            "congressPercent"
        ).innerText =
        percentages[1] + "%";

        document.getElementById(
            "tmcPercent"
        ).innerText =
        percentages[2] + "%";

        //
        document.getElementById(
            "bjpBar"
        ).style.width =
        percentages[0] + "%";

        document.getElementById(
            "congressBar"
        ).style.width =
        percentages[1] + "%";

        document.getElementById(
            "tmcBar"
        ).style.width =
        percentages[2] + "%";

        //

        if(barChart){

            barChart.destroy();

        }

        const barCtx =
        document.getElementById(
            "barChart"
        );

        barChart = new Chart(barCtx, {

            type:"bar",

            data:{

                labels:[
                    "BJP",
                    "Congress",
                    "TMC"
                ],

                datasets:[{

                    label:"Votes",

                    data:[
                        bjpVotes,
                        congressVotes,
                        tmcVotes
                    ],

                    backgroundColor:[
                        "#2563eb",
                        "#7c3aed",
                        "#ec4899"
                    ],

                    borderRadius:12

                }]

            }

        });

        if(doughnutChart){

            doughnutChart.destroy();

        }

        const doughnutCtx =
        document.getElementById(
            "doughnutChart"
        );

        doughnutChart =
        new Chart(doughnutCtx, {

            type:"doughnut",

            data:{

                labels:[
                    "BJP",
                    "Congress",
                    "TMC"
                ],

                datasets:[{

                    data:percentages,

                    backgroundColor:[
                        "#2563eb",
                        "#7c3aed",
                        "#ec4899"
                    ]

                }]

            }

        });

    }

    catch(error){

        console.error(error);

    }

}

loadResults();

setInterval(
    loadResults,
    5000
);