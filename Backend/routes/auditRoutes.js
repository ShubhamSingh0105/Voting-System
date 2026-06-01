const express = require("express");

const router = express.Router();

const {
    getAuditLogs
} = require("../controllers/auditController");

router.get(
    "/logs",
    getAuditLogs
);

module.exports = router;