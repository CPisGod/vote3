// 두 화면(진행자/학생)이 함께 쓰는 Firebase 설정입니다.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getFirestore, doc, collection } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// Firebase 프로젝트: vote3-51aa4
const firebaseConfig = {
  apiKey: "AIzaSyAtaiQuNuenTdEyEqfb3HqxqfyKnBZeiME",
  authDomain: "vote3-51aa4.firebaseapp.com",
  projectId: "vote3-51aa4",
  storageBucket: "vote3-51aa4.firebasestorage.app",
  messagingSenderId: "398108498393",
  appId: "1:398108498393:web:f279da86a82a785b1b21c8"
};
// ▼ 진행자 화면 비밀번호. 소스에 보이므로 다른 곳에서 쓰는 비밀번호는 넣지 마세요.
export const ADMIN_PASSWORD = "2026";

export const isConfigured = !firebaseConfig.apiKey.startsWith("여기에");

export function connect() {
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  return {
    db,
    roomRef: doc(db, "room", "main"),     // 참가팀, 타이머, 상태
    votersRef: collection(db, "voters"),  // 누가 투표를 마쳤는지 (선택한 팀 없음)
    ballotsRef: collection(db, "ballots") // 어느 팀을 골랐는지 (진행자 화면에서 집계)
  };
}
