import { Component } from "react";
import { connect } from "react-redux";

class PurchaseCl extends Component{
    render(){
        return (
            <div className="sub-ctr">
                <h3>Purchase Class Component</h3>
                <hr />
                <select>
                    {this.props.products.map((product, index) => (
                        <option key={index} value={product.price}>{product.pName}</option>
                    ))}
                </select>
           
            </div>
        )
    }
}

const mapStateToProps = (state) => {
    console.log('****', state)
    return {
        products: state.productData
    }
}

export default connect(mapStateToProps)(PurchaseCl);