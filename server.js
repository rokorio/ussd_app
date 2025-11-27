const express=require("express");
const {USSDApp }= require("ussd-flow");
const {setupUSSD }= require("./ussdApp.mjs");

const ussd=setupUSSD(new USSDApp());


const app=express();
app.use(express.json());

app.post("/ussd", async (req, res) =>{
    try{
        const resp = await ussd.handeRequest(req.body);
        res.json(resp);
    }catch(err){
        console.error(err);
        res.status(500).send("server error")
    }
});
const PORT=process.env.PORT || 3000;
app.listen(PORT, () =>console.log(`USSD server is running on port ${PORT}`))