const db = require("../config/db");

exports.checkEligibility = (req, res) => {

    const { voter_id } = req.body;

    const sql =
    "SELECT * FROM voters WHERE voter_id = ?";

    db.query(sql, [voter_id], (err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Database Error"
            });

        }

        if (result.length > 0) {

            return res.json({

                success: true,
                eligible: true,
                voter: result[0]

            });

        }

        res.json({

            success: true,
            eligible: false

        });

    });

};

exports.login = (req, res) => {

    const { voter_id, password } = req.body;

    const sql =
    "SELECT * FROM voters WHERE voter_id = ?";

    db.query(sql, [voter_id], (err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Database Error"
            });

        }

        if (result.length === 0) {

            return res.json({
                success: false,
                message: "Voter ID Not Found"
            });

        }

        const voter = result[0];

        if (voter.password !== password) {

            return res.json({
                success: false,
                message: "Invalid Password"
            });

        }

        res.json({
            success: true,
            message: "Login Successful",
            voter
        });

    });

};

exports.sendOTP = (req, res) => {

    const { voter_id } = req.body;

    db.query(
        "SELECT * FROM voters WHERE voter_id=?",
        [voter_id],
        (err, result) => {

            if(result.length === 0){

                return res.json({
                    success:false,
                    message:"Voter Not Found"
                });

            }

            const otp =
            Math.floor(
                100000 +
                Math.random() * 900000
            );

            db.query(
                "UPDATE voters SET otp_code=? WHERE voter_id=?",
                [otp, voter_id],
                (err) => {

                    if(err){

                        return res.status(500).json({
                            success:false
                        });

                    }

                    res.json({
                        success:true,
                        otp,
                        message:"OTP Generated Successfully"
                    });

                }
            );

        }
    );

};


exports.verifyOTP = (req, res) => {

    const { voter_id, otp } = req.body;

    const sql =
    "SELECT * FROM voters WHERE voter_id=? AND otp_code=?";

    db.query(

        sql,

        [voter_id, otp],

        (err, result) => {

            if(err){

                return res.status(500).json({

                    success:false,

                    message:"Database Error"

                });

            }

            if(result.length === 0){

                return res.json({

                    success:false,

                    message:"Invalid OTP"

                });

            }

            db.query(

                "UPDATE voters SET is_verified=1, otp_code=NULL WHERE voter_id=?",
                [voter_id]

            );

            res.json({

                success:true,

                message:"OTP Verified Successfully"

            });

        }

    );

};

exports.getProfile = (req, res) => {

    const { voter_id } = req.params;

    db.query(
        "SELECT * FROM voters WHERE voter_id=?",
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

            res.json({
                success:true,
                voter:result[0]
            });

        }
    );

};