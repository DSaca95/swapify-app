import NotificationCard from './NotificationCard';
import { useEffect, useState } from "react";
import { database } from "../firebase";
import { ref, onValue } from "firebase/database";
import { useAuth } from "../AuthContext";

function Notifications() {
  const { currentUser } = useAuth();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!currentUser) return;

    const notiRef = ref(database, `users/${currentUser.uid}/notifications`);
    const unsubscribe = onValue(notiRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const formatted = Object.entries(data).map(([id, value]) => ({
          id,
          ...value,
        }));
        setNotifications(formatted);
      } else {
        setNotifications([]);
      }
    });

    return () => unsubscribe();
  }, [currentUser]);
  return (
    <div className='notiContainer'>
      <h1 className='notiHeader'>Notifications</h1>
      <div className='notiBox'>
        {notifications.length > 0 ? (
          notifications.map(notification => (
            <NotificationCard
              key={notification.id}
              id={notification.id}
              item={notification.item}
              user={notification.user}
              message={notification.message}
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