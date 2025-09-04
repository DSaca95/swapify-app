export default function NotificationCard({item, user, onOpen, onDelete}) {
    return (
        <div>
            <div>Offer: </div>
            <div>{item}</div>
            <div>From: </div>
            <div>{user}</div>
            <button className="notiOpenButton" onClick={onOpen}>Open</button>
            <button className="notiDeleteButton" onClick={onDelete}>Delete</button>
        </div>
    )
}