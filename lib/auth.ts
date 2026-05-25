import { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { ConnectDB } from "./db";
import User from "@/models/user";
import bcrypt from "bcryptjs";


export const authOptions:NextAuthOptions={
    providers: [
  GitHubProvider({
    clientId: process.env.GITHUB_ID!,
    clientSecret: process.env.GITHUB_SECRET!
  })
  ,
   GoogleProvider({
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!
  }),
  CredentialsProvider({
    name:"credentials",
    credentials:{
        email:{label:"Email",type:"text"},
        password:{label:"password",type:"password"}
    },
    async authorize(credentials){
        if(!credentials?.email||!credentials?.password){
            throw new Error("Missing Email and Password")
        }
        try {
            await ConnectDB()
            const user =await User.findOne({email:credentials.email})

            if(!user){
                 throw new Error("Not Found User")
            }
            const isvailed = await bcrypt.compare(credentials.password,user.password)
            if(!isvailed){
                 throw new Error("Invailed password ")
            }
            return {
                id:user._id.toString(),
                email:user.email
            }
        } catch (error) {
            console.log("error : ",error)
             throw error
        }
    },
  })
],
callbacks:{
    async jwt({token,user}){
        if(user){
            token.id=user.id
        }
        return token
    },

      async session({session, token}){
        if(session.user){
            session.user.id=token.id as string

        }
        return session
    },

},
pages:{
    signIn:"/login",
    error:"/login",
},
session:{
    strategy:"jwt",
    maxAge:30*24*60*60

},
secret:process.env.NEXTAUTH_SECRET
};