import { create } from "zustand";   //creates the store
import { immer } from "zustand/middleware/immer";
import { persist } from "zustand/middleware";

import { AppwriteException, ID, Models } from "appwrite";
import { account } from "@/models/client/config";


export interface UserPrefs { // a interface (101 ts)
    reputation: number
    //more options come here like 
    //darkMode: boolean
}

//interfaces for ts
interface IAuthStore {
    //have to mention all data and methods here (blueprint)
    session: Models.Session | null;
    jwt: string | null;
    user: Models.User<UserPrefs> | null;
    hydrated: boolean

    setHydrated(): void;//return value is none
    verifySession(): Promise<void>;

    login(
        email: string,         //values passed to func
        password: string
    ) : Promise<   //return val is a promise that might give a object
    {
        success: boolean; 
        error?: AppwriteException | null
    }>;

    createAccount(
        name: string,
        email: string,
        password: string
    ) : Promise<
    {
        success: boolean;
        error?: AppwriteException | null;
    }>;

    logout(): Promise<void>;
}

///creating zustand store 
export const useAuthStore = create<IAuthStore>()(
    persist(
        immer((set) => ({
            //store =>
            //global states
            session: null,
            jwt: null,
            user: null,
            hydrated: false,

            //methods that modify the states
            setHydrated(){
                set({hydrated: true})
            },

            async verifySession(){
                try {
                    const session = await account.getSession("current")
                    set({session})
                } catch (error) {
                    console.log(error)
                }
            },

            async login(email: string, password: string) {
                try {
                    const session = await account.createEmailPasswordSession(email, password)
                    const [user, {jwt}] = await Promise.all([
                        account.get<UserPrefs>(),
                        account.createJWT()
                    ])

                    if(!user.prefs?.reputation) await account.updatePrefs<UserPrefs>({
                        reputation: 0
                    })

                    set({session, user, jwt})
                    return {success: true};
                } catch (error) {
                    console.log(error)
                    return {success: false, error: error instanceof AppwriteException? error : null}
                }
            },

            async createAccount(name: string, email: string, password: string){
                try {
                    await account.create(ID.unique(), email, password, name);
                    return {success: true};
                } catch (error) {
                    console.log(error)
                    return {success: false, error: error instanceof AppwriteException? error : null}
                }
            },

            async logout() {
                try {
                    await account.deleteSessions()
                    set({session: null, jwt: null, user: null})
                } catch (error) {
                    console.log(error)
                }
            },
        })),
        { //persist configs
            name: "auth",
            onRehydrateStorage(){
                //returns a callback
                return (state, error)=>{
                    if(!error) state?.setHydrated()
                }
            }
        }
    )
)