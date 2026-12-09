import { create } from "zustand";
import { authClient } from "@/lib/auth-client";

interface AuthState {
    isAuthenticating: boolean;
    googleSignIn: () => Promise<void>;
    facebookSignIn: () => Promise<void>;
}

export const AuthStore = create<AuthState>((set) => ({
    isAuthenticating: false,

    googleSignIn: async () => {
        await authClient.signIn.social({
            provider: "google",
        });
    },

    facebookSignIn: async () => {
        await authClient.signIn.social({
            provider: "facebook",
        });
    }
}))