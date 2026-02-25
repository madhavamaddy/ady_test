
const exp = require('express')

const application = exp()

application.get('/test',

    (request,response)=>{

        response.send("Hello I am a Test API")

    }

)

application.post('/send',(req,res)=>{
    const { data } = req.body
    console.log(data)
})


application.listen(5000,()=>{
    console.log("Server is Started...... :)")
})