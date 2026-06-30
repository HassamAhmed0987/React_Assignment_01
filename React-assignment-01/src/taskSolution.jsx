import React from "react";
import Card from "./component/infoCard"


// 1) Show all products by sorting on price (low high)
// 2) Show only those products whose price is greater than 45000, sorted by price (high to low)
// 3) Show all products after increasing their price by 10%.
// 4) Show all products whose name starts with 'a' or 'A'
// 5) Show top 3 most expensive products
// 6) Show all products with price labeled as (Below average or Above average)


let products = [
    { id: 101, title: "Apple iPhone 15", price: 285000, status: true },
    { id: 102, title: "Samsung Galaxy S24", price: 245000, status: true },
    { id: 103, title: "Dell XPS 13 Laptop", price: 395000, status: false },
    { id: 104, title: "Sony WH-1000XM5 Headphones", price: 98000, status: true },
    { id: 105, title: "Apple Watch Series 9", price: 145000, status: true },
    { id: 106, title: "LG 55-inch 4K Smart TV", price: 210000, status: false },
]


// 6) Show all products with price labeled as (Below average or Above average)
// let avg = [...products].reduce((acc, val) => {
//    return acc += val.price
// }, 0) / products.length

// function TaskSolution() {
//     return (
//         <div style={{display: "flex"}}>
//             {products.map(p => <Card  key={p.id} product={p} isAboveAvg={avg < p.price}/>)}
//         </div>
//     )
// }
// export default TaskSolution




// // 5) Show top 3 most expensive products

// let Top3Expensive = [...products].sort((a, b) => b.price - a.price).slice(0, 3)

// function TaskSolution() {
//     return (
//         <div style={{display: "flex"}}>
//             {Top3Expensive.map(p => <Card key={p.id} product={p}/>)}
//         </div>
//     )
// }
// export default TaskSolution




// // 4) Show all products whose name starts with 'a' or 'A'

// let filteredProduct = [...products].filter(p => p.title[0] === "A" || p.title[0] === "a")



// function TaskSolution() {
//     return (
//         <div style={{display: "flex"}}>
//             {filteredProduct.map(p => <Card key={p.title} product={p}/>)}
//         </div>
//     )
// }
// export default TaskSolution




// // 3) Show all products after increasing their price by 10%.
// function TaskSolution() {
//     return (
//         <div style={{display: "flex"}}>
//             {products.map(p => <Card key={p.title} product={{...p, price: (p.price * 1.10).toFixed(2)}}/>)}
//         </div>
//     )
// }
// export default TaskSolution



// // 2) Show only those products whose price is greater than 45000, sorted by price (high to low)

// let filterProduct = [...products].filter(p => p.price > 100000)

// function TaskSolution() {
//     return (
//         <div style={{display: "flex"}}>
//             {filterProduct.map(p => <Card product={p}/>)}
//         </div>
//     )
// }
// export default TaskSolution




// // 1) Show all products by sorting on price (low high)

// let sortedProduct = [...products].sort((a,b) => a.price - b.price)

// console.log(sortedProduct);

// function TaskSolution() {
//     return (
//         <div style={{display: "flex"}}>
//             {sortedProduct.map(p => <Card product={p}/>)}
//         </div>
//     )
// }


// export default TaskSolution




