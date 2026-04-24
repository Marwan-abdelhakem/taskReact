export default function CartItem({ item, onAdd }) {
    return (
        <div >
            <span>{item.name} : {item.quantity}</span>
            <button className="btn" onClick={() => onAdd(item.id)}>+</button>
        </div>
    );
}