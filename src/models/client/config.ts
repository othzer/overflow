//how can the app connect to appwrite

//get the code from appwrite->api ref->account
import { Client, Account, Avatars, Databases, Storage } from "appwrite";
import env from "@/app/env";

const client = new Client()
    .setEndpoint(env.appwrite.endpoint) // Your API Endpoint
    .setProject(env.appwrite.projectId); // Your project ID

const account = new Account(client);         //creating instances
const databases= new Databases(client);
const avatars =  new Avatars(client);
const storage = new Storage(client);

export {client, account, databases, avatars, storage}  //client can talk to any ~db

//client or frontend all done
