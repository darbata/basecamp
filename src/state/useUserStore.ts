import {create} from 'zustand';
import {clientId} from "@/config/githubClientIdConfig";
import {UserModel} from "@/data/UserModel";

interface UserState {
    user: UserModel | null;
    setUser: (user: UserModel) => void;
    clearUser: () => void;
    connectGithub: () => void;
}

export const useUserStore = create<UserState>((set) => ({
    user: null,
    setUser: (user: UserModel) => set({user: user}),
    clearUser: () => set({user: null}),

    // redirect to Github SSO prompts user to authorise app
    // once complete redirects to /github
    connectGithub: () => {
        const githubDomain = "https://github.com/login/oauth/authorize";
        window.location.href = `${githubDomain}?client_id=${clientId}`;
    }
}));