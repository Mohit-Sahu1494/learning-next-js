import { NextRequest,NextResponse } from "next/server";
import { ConnectDB } from "@/lib/db";
import User from "@/models/user";

export async function POST(req: NextRequest, res: NextResponse) {
    try{
        const {email,password}=await req.json()
          console.log(email,password)
        if(!email ||!password){
            return NextResponse.json(
                {error:"Email and Password is Required "},
                {status:400}
            )
        }
        await ConnectDB();


        const exsitingUser=await User.findOne({email})

        if(exsitingUser){
             return NextResponse.json(
                {error:"User Already Register with Email "},
                {status:400}
            )
        }
       const createuser=await User.create({
            email,
            password
        })
        return NextResponse.json(
                {message:"User Register Successfull "},
                {status:200}
            )

    }
    catch(error){
        console.log("Registertion error : ",error)
        return NextResponse.json(
                {error:"User Registerd failed"},
                {status:400}
            )
    }
   
}