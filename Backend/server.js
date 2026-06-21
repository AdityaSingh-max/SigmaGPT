import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import dns from "dns";
import chatRoutes from "./routes/chat.js"

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(cors());

app.use("/api", chatRoutes);

app.listen(PORT, ()=>{
    console.log(`server runing on ${PORT}`);
    connectDB();
});

const connectDB = async() => {
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Connected with db");
    } catch(err){
        console.log("Failed to connect with DB", err);
    }
}

// app.post("/test", async(req,res)=>{
//     const options ={
//         method: "POST",
//         header: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${process.env.OPEN_API_KEY}`
//         },
//         body: JSON.stringify({
//             model: "gpt-4o-mini",
//             messages: [{
//                 role: "user",
//                 content: req.body.message
//             }]
//         })
//     };

//     try{
//        const responce = await fetch("http://api.openai.com/v1/chat/completions", options);
//        const data = await responce.json();
//     //    console.log(data);
//        res.send(data.choices[0].message.content);
//     } catch(err){
//         console.log(err);
//     }
// });