import { useDispatch, useSelector } from "react-redux";
// import { PURCHASE } from "../store/actions";
import { purchase } from "../store/productSlice";

const Purchase = () => {
    const products = useSelector((state) => state.pr.productData);
    // const loginDet = useSelector((state) => state.loginData); 
    const loginDet = useSelector((state) => state.login.loginData); // bcz of combine reducer(combine reducer is key value pair)
    const dispatch = useDispatch();
    const handleChange = (e) => {
        let price = e.target.value;
        let pname = e.target.options[e.target.selectedIndex].text;
        let obj = {price, pname}
        
        // dispatch({type: PURCHASE, payLoad: obj});

        dispatch(purchase(obj));
    }
    return (
        <div className="sub-ctr">
            <h3>Purchase Component : {loginDet}</h3>
            <hr />
            <select onChange={(e) => handleChange(e)}>
                {products.map((product, index) => (
                    <option key={index} value={product.price}>{product.pName}</option>
                ))}
            </select>
           
        </div>
    )
}
export default Purchase;