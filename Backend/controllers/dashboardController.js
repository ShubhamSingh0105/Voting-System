const db = require("../config/db");

exports.getDashboardStats = (req, res) => {

    const stats = {};

    db.query(
        "SELECT COUNT(*) AS totalVoters FROM voters",
        (err, votersResult) => {

            if(err){
                return res.status(500).json(err);
            }

            stats.totalVoters =
            votersResult[0].totalVoters;

            db.query(
                "SELECT COUNT(*) AS totalVotes FROM votes",
                (err, votesResult) => {

                    if(err){
                        return res.status(500).json(err);
                    }

                    stats.totalVotes =
                    votesResult[0].totalVotes;

                    stats.turnout =
                    stats.totalVoters > 0
                    ? (
                        (
                            stats.totalVotes /
                            stats.totalVoters
                        ) * 100
                    ).toFixed(2)
                    : 0;

                    res.json({

                        success:true,

                        stats

                    });

                }
            );

        }
    );

};