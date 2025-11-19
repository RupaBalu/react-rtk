import { useDispatch, useSelector } from "react-redux"
import { userlogin } from "../store/loginSlice";

const Login = () => {
    
    const loginDet = useSelector((state) => state.login.users);
    const dispatch = useDispatch();
    const handleChange = (e) => {
        const val = e.target.options[e.target.selectedIndex].text;
        dispatch(userlogin(val));
    }
    return(
        <div className="sub-ctr">
            <h3>Login ctr</h3>
            <hr />  
            <select onChange={(e) => handleChange(e)}>
                {loginDet.map((item, index) => (
                    <option key={index}>{item}</option>
                ))}
            </select>
        </div>

    )
}
export default Login