import { useState } from "react"
import CartItem from "./CartItem"

export default function Cart() {
    const [item, setItem] = useState([
        { id: 1, name: "burger", count: 0 },
        { id: 1, name: "frais", count: 0 },
        { id: 1, name: "water", count: 0 },
    ])


    return (
        <div>
            <CartItem />
        </div>
    )
}
