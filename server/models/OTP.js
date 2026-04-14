const mongoose = require("mongoose");
const mailSender = require("../utils/mailSender");

// FIX: yaha change karo (destructure hata diya)
const emailTemplate = require("../mail/templates/emailVerificationTemplate");

const OTPSchema = new mongoose.Schema({
	email: {
		type: String,
		required: true,
	},
	otp: {
		type: String,
		required: true,
	},
	createdAt: {
		type: Date,
		default: Date.now,
		expires: 60 * 5 ,
	},
});

// Email function
async function sendVerificationEmail(email, otp) {
	try {
		const mailResponse = await mailSender(
			email,
			"Verification Email",
			emailTemplate(otp) // 
		);
		console.log("Email sent successfully: ", mailResponse.response);
	} catch (error) {
		console.log("Error occurred while sending email: ", error);
	}
}

// Pre-save hook
OTPSchema.pre("save", async function () {
  if (this.isNew) {
    sendVerificationEmail(this.email, this.otp);
  }
});

const OTP = mongoose.model("OTP", OTPSchema);

module.exports = OTP;