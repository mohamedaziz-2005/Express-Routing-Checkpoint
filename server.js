const express = require('express')
const app = express()
const port = 5000


const testime =(req,res,next)=>{
    const currentDate=new Date()
    const currentHoure = currentDate.getHours()
    const currentDay = currentDate.getDay()
    console.log(currentHoure)
    if(currentHoure>=17 || currentHoure<=9 || currentDay==0 || currentDay==6 ){
        return res.send("Service unavailable outside business hours")

    }
    next()

}



app.use(testime)
app.get("/",(req,res)=>{
    //console.log(__dirname)
    res.sendFile(__dirname+"/public/Homepage.html")
})

app.get("/contact",(req,res)=>{
    //console.log(__dirname)
    res.sendFile(__dirname+"/public/Contactus.html")
})

app.get("/services",(req,res)=>{
    //console.log(__dirname)
    res.sendFile(__dirname+"/public/OurServices.html")
})


app.listen(port , console.log(`Server is runnig on the ${port}`))