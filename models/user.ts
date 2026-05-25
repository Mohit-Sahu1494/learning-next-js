import mongoose,{Schema,model,models} from "mongoose";
import bcrypt from "bcryptjs";

export interface user{
    email:string;
    password:string;
    id?:mongoose.Types.ObjectId;
    createdAt?:Date;
    updatedAt?:Date;
}

const userSchema=new Schema<user>({
   email:{
    type:String,
    required:true,
    unique:true
   },
   password:{
    type:String,
    required:true
   }
},{timestamps:true})

userSchema.pre("save",async function(){
    if(this.isModified("password")){
        this.password=await bcrypt.hash(this.password,10)
    }
})

const User=models?.User||model<user>("User",userSchema)

export default User;