import mongoose from "mongoose";
const MONGOB_URL=process.env.MONGODB_URL!

if(!MONGOB_URL){
    throw new Error("please define the mongose url variable in env")
}

let cached=global.mongoose

if(!cached){
   cached= global.mongoose={
        conn:null,
        promise:null
    }
}

export async function ConnectDB(){
    if(cached.conn){
        return cached.conn
    }
    if(!cached.promise){
       mongoose
       .connect(`${MONGOB_URL}/heelo`)
       .then(()=>mongoose.connection)
    }
    try{
        cached.conn=await cached.promise
    }
    catch(error){
        console.log("Error :- ",error)
        cached.promise=null
        throw error
    }
    return cached.conn
}