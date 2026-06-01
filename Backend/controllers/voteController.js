const db = require("../config/db");

exports.castVote = (req, res) => {

    const {
        voter_id,
        candidate_id
    } = req.body;

    db.query(

        "SELECT has_voted FROM voters WHERE voter_id=?",

        [voter_id],

        (err, result) => {

            if(err){

                return res.status(500).json({

                    success:false

                });

            }

            if(result.length === 0){

                return res.json({

                    success:false,

                    message:"Voter Not Found"

                });

            }

            if(result[0].has_voted){

                return res.json({

                    success:false,

                    message:"You Have Already Voted"

                });

            }

            db.query(

                "INSERT INTO votes(voter_id,candidate_id) VALUES (?,?)",

                [voter_id,candidate_id],

                (err) => {

                    if(err){

                        return res.status(500).json({

                            success:false

                        });

                    }

                    db.query(

                        "UPDATE voters SET has_voted=True WHERE voter_id=?",

                        [voter_id]

                    );

                    db.query(

                        `INSERT INTO audit_logs
                        (voter_id,action_type,description)
                        VALUES (?,?,?)`,

                        [

                            voter_id,

                            "VOTE",

                            "Vote Cast Successfully"

                        ]

                    );

                    res.json({

                        success:true,

                        message:
                        "Vote Cast Successfully"

                    });

                }

            );

        }

    );

};