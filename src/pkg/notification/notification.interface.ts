//interface 3shan mailjet ,nodemailer 3ndhom nfs el method "send'"
export interface INotificationProvider{
    send(to:string,title:string,Body:string):Promise<void>;
}