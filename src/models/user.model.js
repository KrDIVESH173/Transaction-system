const mongoose=require('mongoose');
const bcrypt=require('bcrypt')

const userSchema=mongoose.Schema({
     email:{
            type:string,
            required:[true,"Email is required for further process"],
            trim:true,
            unique:[true,"Email alredy exists"],
            lowercase:true,
            match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/,"Invalid Email Address"],
            minlength:[5,'Email must be 5 characters long'],
        },

        name:{
             type:string,
             required:[true,"Name is required for creating the account"],

        },

        password:{
            type:string,
            required:[true,"password is needed"],
            minlength:[6,'Password must be more than 6 characters '],
            select:false//agar hum query ke se data mangawayenge to password bina maange apne app nhi aayega......
        }
},{
    timestamps:true,
})

userSchema.pre("save",async function(next){
if(!this.isModified("password")){
    return next();
}

  const hash= await bcrypt.hash(this.password,10)
  this.password=hash;
  return next(); 
})
userSchema.methods.comparePassword= async function(password){
     return await bcrypt.compare(password,this.password)
}

const userModel=mongoose.model('user',userSchema)

module.exports=userModel