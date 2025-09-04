import NotificationCard from './NotificationCard';

const notifications = [
  {id:1, item: 'Robin biciklije', user: 'Nem Robin'}
];

function Notifications() {
  return (
    <div className='notiContainer'>
      <h1 className='notiHeader'>Notifications</h1>
      <div className='notiBox'>
        {notifications.length > 0 ? (
          notifications.map(notification => (
            <NotificationCard
              key={notification.id}
              item={notification.item}
              user={notification.user}
            />
          ))
        ) : (
          <p className='notiEmptyTag'>No notifications here...</p>
        )}
      </div>
    </div>
  );
}
export default Notifications