import { db, answerCollection } from "../name"
import { databases } from "./config"
import { Permission } from "appwrite"

export default async function createAnswerCollection(){
    //create collection
    await databases.createCollection(db, answerCollection, answerCollection, [
        Permission.read("any"),
        Permission.create("users"),
        Permission.read("users"),
        Permission.update("users"),
        Permission.delete("users"),
    ])
    console.log("answer collection created")

    //create attributes
    await Promise.all([
        databases.createStringAttribute(db, answerCollection, "content", 30000, true),
        databases.createStringAttribute(db, answerCollection, "questionId", 50, true),
        databases.createStringAttribute(db, answerCollection, "authorId", 50, true),

    ])
    console.log("answer attributes created")

}