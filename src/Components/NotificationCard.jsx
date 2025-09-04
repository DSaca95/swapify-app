export default function NotificationCard({item, user, onOpen, onDelete}) {
    return (
        <div className="noti-card">
            <h3>Offer: {item}</h3>
            <p>From: {user} </p>
            <div>
            <button className="notiOpenButton" onClick={onOpen}>👁️</button>
            <button className="notiDeleteButton" onClick={onDelete}>🗑️</button>
            </div>
        </div>
    )
}