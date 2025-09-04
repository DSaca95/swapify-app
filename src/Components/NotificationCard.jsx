export default function NotificationCard({ id, item, user, message, onOpen, onDelete }) {
  return (
    <div className="notiCard">
      <div><strong>Offer:</strong> {item}</div>
      <div><strong>From:</strong> {user}</div>
      {message && <div><strong>Message:</strong> {message}</div>}
      
      <div className="notiActions">
        <button className="notiOpenButton" onClick={() => onOpen(id)}>👁️</button>
        <button className="notiDeleteButton" onClick={() => onDelete(id)}>🗑️</button>
      </div>
    </div>
  );
}
