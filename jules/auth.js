import { db, auth } from "./firebase-config.js";
import {
  ref,
  onValue,
} from "https://www.gstatic.com/firebasejs/10.4.0/firebase-database.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";

let adminUIDs = [];

const adminsRef = ref(db, "admins");
onValue(adminsRef, (snapshot) => {
  const admins = snapshot.val() || {};
  adminUIDs = Object.keys(admins);
  console.log("Updated admin list:", adminUIDs);
});

async function isUserAdmin(user) {
  if (!user) {
    return false;
  }
  return adminUIDs.includes(user.uid);
}

export { isUserAdmin, onAuthStateChanged, auth };
