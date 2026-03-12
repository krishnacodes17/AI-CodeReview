const aiServices = require("../service/ai.service")

module.exports = async (req,res)=>{
    const prompt = req.body.code;

    if(!prompt){
        return res.status(400).json({
            message:"Prompt is required"
        })
    }


    const response = await aiServices(prompt)
    res.send(response)
}