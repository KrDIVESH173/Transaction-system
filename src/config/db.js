const mongoose=require('mongoose')

function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("server is connected to DB");
    })
    .catch(err=>{
        console.log("Error connecting to DB")
        process.exit(1);//  faaltu ka database connect nhi hua to server resources conume karega
    })
}
module.exports=connectToDB