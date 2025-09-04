export default function NotificationCard({item, user, onOpen, onDelete}) {
    return (
        <div>
            <div>Offer: {item}</div>
            <div>From: {user} </div>
            <button className="notiOpenButton" onClick={onOpen}>👁️</button>
            <button className="notiDeleteButton" onClick={onDelete}>🗑️</button>
        </div>
    )
}