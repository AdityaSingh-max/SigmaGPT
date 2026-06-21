import "dotenv/config";

const getOpenAIAPIResponce = async(message) => {
    const options ={
        method: "POST",
        header: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPEN_API_KEY}`
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [{
                role: "user",
                content: message
            }]
        })
    };

    try{
       const responce = await fetch("http://api.openai.com/v1/chat/completions", options);
       const data = await responce.json();
    //    console.log(data);
       return data.choices[0].message.content;  //reply
    } catch(err){
        console.log(err);
    }
};

export default getOpenAIAPIResponce;