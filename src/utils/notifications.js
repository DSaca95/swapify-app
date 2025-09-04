import {ref, push} from "firebase/database";
import { database } from "../firebase";

export function sendNotification(ownerId, currentUser, offer) {
    if (!ownerId) return;

    const userName = currentUser.displayName || currentUser.email || "Unknown User";

  push(ref(database, `users/${ownerId}/notifications`), {
    message: `${userName} would like to claim your offer.`,
    item: offer.title,
    user: userName,
    read: false,
    createdAt: Date.now()
  });
}