const db = require("../config/db");

exports.getResults = (req, res) => {

    const sql = `
    SELECT
        c.candidate_name,
        c.party_name,
        COUNT(v.vote_id) AS votes
    FROM candidates c
    LEFT JOIN votes v
    ON c.candidate_id = v.candidate_id
    GROUP BY c.candidate_id
    ORDER BY votes DESC
    `;

    db.query(sql, (err, result) => {

        if(err){

            return res.status(500).json(err);

        }

        res.json(result);

    });

};