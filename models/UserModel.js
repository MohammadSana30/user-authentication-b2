import {Schema,model} from 'mongoose';
const userSchema = new Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        trim:true 
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:[true,"Email already exists"],
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minLength:[3,"Password must be at least 3 characters long"]
    },
    role:{
        type:String,
        enum:{
            values:["user","admin"], message:"Invalid role"},
        default:"user"//do it
    },
    active:{
        type:Boolean,
        default:true
    }
},{
    timestamps:true,versionKey:false,strict:"throw"
});
const User = model('User', userSchema);
export default User;