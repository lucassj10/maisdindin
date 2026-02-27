import { create } from 'zustand';

interface UserData {
  uid: string;
  nome: string;
  apelido?: string;
  telefone?: string;
  email: string | null;
}

interface AuthState {
  user: UserData | null;
  isLoading: boolean;
  setUser: (user: UserData | null) => void;
  setLoading: (isLoading: boolean) => void;
  // futuramente adicionaremos signIn, signUp e signOut aqui se desejarmos
  // centralizar a lógica. No momento, como a request principal pode ficar
  // na tela de cadastro para facilidade de tratamento de erro, manteremos
  // os setters básicos.
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
}));
