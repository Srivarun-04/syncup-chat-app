import { Resend } from "resend";
import { ENV } from "./env.js";

console.log(process.env.RESEND_API_KEY);
export const resendClient = new Resend(ENV.RESEND_API_KEY);

export const sender = {
  email: ENV.EMAIL_FROM,
  name: ENV.EMAIL_FROM_NAME,
};
