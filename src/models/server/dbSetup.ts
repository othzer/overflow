import { db } from "../name";
import createAnswerCollection from "./answer.collection";
import createQuestionCollection from "./question.collection";
import createCommentCollection from "./comment.collection";
import createVoteCollection from "./vote.collection";

import { databases } from "./config";

export default async function getOrCreateDB(){
    try {
        await databases.get(db)  //connecting if exist
        console.log("Database connected")  
    } catch (error) {
        try {
            await databases.create(db, db) //creating if not exist
            console.log("Database created")

            //create collections
            await Promise.all([
                createAnswerCollection(),
                createCommentCollection(),
                createVoteCollection(),
                createQuestionCollection(),
            ])
            console.log("COllections created successfully")
            console.log("Database connected");
        } catch (error) {
            console.log("Error creating databases or collection", error)
        }
    }

    return databases
}