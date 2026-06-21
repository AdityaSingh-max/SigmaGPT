import express from "express";
import Thread from "../modles/Thread.js";
import getOpenAIAPIResponce from "../utils/openai.js";

const router = express.Router();

router.post("/test", async(req,res)=>{
    try{
        const thread = new Thread({
            threadId: "xyz",
            title: "Testing New Thread",
        });

        const response = await thread.save();
        res.send(response);

    } catch(err){
        console.log(err);
        res.status(500).json({error: "Failed to save in DB"});
    }
});

//Get all threads
router.get("/thread", async(req,res)=>{
    try{
        const threads = await Thread.find({}).sort({updatedAt: -1});
        //descending order of updatedAt...most recent data on the top
        res.json(threads);
    } catch(err){
        console.log(err);
        res.status(500).json({error: "Failed to fetch threads"});
    }
});

//
router.get("/thread/:threadId", async(req,res)=>{
    const {threadId} = req.params;

    try{
        const thread = await Thread.findOne({threadId});
        if(!thread){
            res.status(404).json({error: "Thread not found"});
        }
        return res.json(thread.messages);

    } catch(err){
        console.log(err);
        res.status(500).json({error: "Failed to fetch chat"});
    }
});

//
router.delete("/thread/:threadId", async(req,res)=>{
    const {threadId} = req.params;

    try{
        const deleted = await Thread.findOneAndDelete({threadId});
        if(!deleted){
            res.status(404).json({error: "Thread not found"});
        }
        res.status(200).json({success: "Thread deleted successfully"});

    } catch(err){
        console.log(err);
        res.status(500).json({error: "Failed to delete thread"});
    }
});


router.post("/chat", async (req, res) => {
    const { threadId, message } = req.body;

    if (!threadId || !message) {
        return res.status(400).json({
            error: "missing required fields"
        });
    }

    try {
        let thread = await Thread.findOne({ threadId });

        if (!thread) {
            thread = new Thread({
                threadId,
                title: message,
                messages: [
                    { role: "user", content: message }
                ]
            });
        } else {
            thread.messages.push({
                role: "user",
                content: message
            });
        }

        const assistantReply =
            await getOpenAIAPIResponce(message);

        thread.messages.push({
            role: "assistant",
            content: assistantReply
        });

        thread.updatedAt = new Date();

        await thread.save();

        return res.json({
            reply: assistantReply
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            error: "Something went wrong"
        });
    }
});

//
// router.post("/chat", async(req,res)=>{
//     const {threadId, message} = req.body;

//     if(!threadId || !message) {
//         res.status(400).json({error: "missing required fields"});
//     }

//     try{
//         let thread = await Thread.findOne({threadId});
//         if(!thread){
//             //create a new thread in the DB
//             thread = new Thread({
//                 threadId,
//                 title: message,
//                 messages: [{role: "user", content: message}]
//             });
//         } else{
//             thread.messages.push({role: "user", content: message});
//         }

//         const assistantReply = await getOpenAIAPIResponce(message);

//         thread.messages.push({role: "assistant", content: assistantReply});
//         thread.updatedAt = new Date();

//         await thread.save();
//         res.json({reply: assistantReply});

//     } catch(err){
//         console.log(err);
//         res.status(500).json({error: "something wents wrong"});
//     }
// });

export default router;