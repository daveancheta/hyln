import { create } from "zustand";
import { createAuthClient } from "better-auth/client";

const authClient = createAuthClient();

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