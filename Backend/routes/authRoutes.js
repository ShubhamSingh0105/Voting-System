const express = require("express");

const router = express.Router();

const {
    checkEligibility,
    login,
    sendOTP,
    verifyOTP
} = require("../controllers/authController");

router.post(
    "/send-otp",
    sendOTP
);


router.post(
    "/verify-otp",
    verifyOTP
);

router.post(
    "/check-eligibility",
    checkEligibility
);

router.post(
    "/login",
    login
);

module.exports = router;