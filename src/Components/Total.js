import { useSelector } from "react-redux";

const Total = () => {
    const total = useSelector((state) => state.pr.totalData);
    const loginDet = useSelector((state) => state.login.loginData);
    return (
        <div className="sub-ctr">
            <h3>Total Component : {loginDet}</h3>
            <hr />
            {total}
        </div>
    )
}
export default Total;