import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { register, login, getme } from "../service/auth.api";
import { setUser, setLoading, setError } from "../auth.slice";

export default function useAuth() {
    const dispatch = useDispatch();
    const navigate = useNavigate(); 

    async function handleRegister({email, password, username}) {
        try{
            dispatch(setLoading(true));
            const response = await register({email, password, username});
            dispatch(setUser(response.user));
            navigate("/");
        } catch(error) {
            dispatch(setError(error.message));
        } finally {
            dispatch(setLoading(false));
        }
    }

    async function handleLogin({email, password}) {
        try{
            dispatch(setLoading(true));
            const response = await login({email, password});
            dispatch(setUser(response.user));
            navigate("/");
        } catch(error) {
            dispatch(setError(error.message));
        } finally {
            dispatch(setLoading(false));
        }
    }

    async function handleGetMe() {
        try{
            const response = await getme()
            dispatch(setUser(response.user));
        } catch(error) {
            dispatch(setError(error.message));
        }
        
    }

    return {
        handleLogin,
        handleRegister,
        handleGetMe
    }
    
}