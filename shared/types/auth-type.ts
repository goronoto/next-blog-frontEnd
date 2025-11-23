export interface UsersData {
    email: string;
    userName?: string;
    avatarUrl?: string;
    password: string;
}

export interface loginData {
    email: string;
    password: string;
}

export interface User {
    name: string;
    email: string;
    id: string;
    avatarUrl?: string;
}

export interface authContextType {
    user: User | null;
    isLoading: boolean;
    login: (token: string, userData: User) => void;
    logout: () => void;
}
