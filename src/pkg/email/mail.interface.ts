//interface 3shan mailjet ,nodemailer 3ndhom nfs el method "send'"
export interface MailProvider{
    send(email:string,subject:string,html:string):Promise<void>;
}