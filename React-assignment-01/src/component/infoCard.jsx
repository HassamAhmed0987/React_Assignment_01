import React from "react";


function Card(props) {

    const {product, isAboveAvg} = props
    return (
        <div style={{border: "1px solid black", padding: "10px"}}>
            <h2>Title {product.title}</h2>
            <h3>Price {product.price}</h3>
            <p>Status {product.status ? "Available" : "Not Available"}</p>
            <p>{isAboveAvg?"Above Average": "Below Average"}</p>
            <hr />
        </div>
    )

}

export default Card











