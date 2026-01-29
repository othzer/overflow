import { questionAttachmentBucket } from "../name";
import { Permission } from "appwrite";
import { storage } from "./config";

export default async function getOrCreateStorage(){
    try {
        //if storage already there get it
        await storage.getBucket(questionAttachmentBucket);
        console.log("Storage connected");
    } catch (error) {
        //if storage not there try to create
        try {
            await storage.createBucket(
                questionAttachmentBucket, 
                questionAttachmentBucket,
                [
                    Permission.read("any"),
                    Permission.create("users"),
                    Permission.read("users"),
                    Permission.update("users"),
                    Permission.delete("users"),
                ],
                false,
                undefined,
                undefined,
                ["jpg", "png", "gif", "jpeg", "web", "heic"]
            );
            console.log("Storgae Created");
            console.log("Storgae Connected");
        } catch (error) {
            console.log("Error creating storage: ",error );
        }
    }
}