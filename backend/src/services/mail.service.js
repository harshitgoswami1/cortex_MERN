import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
        type: "OAuth2",
        user: process.env.GOOGLE_USER,
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        refreshToken: process.env.GOOGLE_REFRESH_TOKEN
    }
})

transporter.verify().then(() => {
    console.log("Connected to email server");
}).catch((error) => {
    console.log(error);
})

export async function sendEmail(to, subject,html,text) {
    try {
        const details = await transporter.sendMail({
            from: process.env.GOOGLE_USER,
            to,
            subject,
            text,
            html
        });
        console.log("Email sent successfully",details);
    } catch (error) {
        console.log(error);
    }
}
