export interface User{
    id:string,
    name:string,
    email:string,
    password:string
}
export interface Auth{
    user:User|null,
    users:User[],
    register:(email:string,password:string,name:string)=>void
    login:(email:string,password:string)=>boolean,
    logout:()=>void
}
