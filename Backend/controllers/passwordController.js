const db = require("../config/db");

exports.resetPassword = (req, res) => {

    const {
        voter_id,
        newPassword
    } = req.body;

    db.query(
        "UPDATE voters SET password=? WHERE voter_id=?",
        [newPassword, voter_id],
        (err) => {

            if(err){

                return res.status(500).json({
                    success:false,
                    message:"Database Error"
                });

            }

            res.json({
                success:true,
                message:"Password Updated Successfully"
            });

        }
    );

};