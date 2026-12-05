import { MailjetProvider } from "../../pkg/notification/mailjet";
import { NodemailerProvider } from "../../pkg/notification/nodemailer";
import {env}from "../config/env"
import { FirebaseProvider } from "../../pkg/notification/firebase";
import fs from'node:fs';
export const mailjetProvider=new MailjetProvider({
    apiKey:env.mailjet.apiKey,
    apiSecret:env.mailjet.apiSecret,
    fromEmail:env.mailjet.fromEmail,
    fromName:env.mailjet.fromName,
});
export const nodemailerProvider=new NodemailerProvider(env.nodemailer);
const firebaseConfig =JSON.parse(fs.readFileSync('src\lib\config\social-app-48-4-17ea8-firebase-adminsdk-fbsvc-b48294d48a.json','utf-8'));
export const firebaseProvider=new FirebaseProvider( firebaseConfig);