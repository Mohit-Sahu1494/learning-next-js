import { create } from "zustand";
import type { Auth, User } from "@/Types/auth.type";

export const useAuthStore = create<Auth>((set, get) => ({
  user: null,
  users: [],

  register: (email, password, name) => {
    const obj: User = {
      id: Date.now().toString(),
      email,
      password,
      name,
    };

    set((state) => ({
      users: [...state.users, obj],
    }));
  },

  login: (email, password) => {
    const searchUser=get().users.find((u)=>u.email.toString()===u.password.toString())
    if(searchUser){
        set((state)=>({
          user:searchUser
        }))
        return true
    }
    return false;
  },

  logout: () => {
    set((state)=>({
        user:null
    }))
  },
}));