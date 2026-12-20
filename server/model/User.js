import mongoose from "mongoose";
import bcryptjs from "bcryptjs";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        maxLength:[50,"Name should not exceed 50 characters"]
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
        trim:true,
        lowercase:true,
        match:[/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,"Please enter a valid email address"]
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minLength:[6,"Password should be at least 6 characters long"],
        select:false // Exclude password field from query results by default
    }
},{timestamps:true});


// hash the password before saving in the database
userSchema.pre("save", async function(next){
    if(!this.isModified("password")){
        return next();
    }
    const salt = await bcryptjs.genSalt(12);
    this.password = await bcryptjs.hash(this.password,salt);
    next();
});

userSchema.methods.comparePassword = async function(enteredPassword){
    return await bcryptjs.compare(enteredPassword,this.password);
}
export default mongoose.model("User",userSchema);
