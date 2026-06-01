const db = require("../config/db");

exports.getAuditLogs = (req,res) => {

    db.query(

        `SELECT *
         FROM audit_logs
         ORDER BY action_time DESC`,

        (err,result) => {

            if(err){

                return res.status(500).json({

                    success:false

                });

            }

            res.json({

                success:true,

                logs:result

            });

        }

    );

};