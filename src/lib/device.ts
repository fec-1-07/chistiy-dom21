export const DEVICE_KEY = "cd21_device_id";
export const USER_KEY = "cd21_user_id";

export function getDeviceId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem(DEVICE_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(DEVICE_KEY, id);
  }
  return id;
}

export function setUserId(id: string) {
  localStorage.setItem(USER_KEY, id);
}

export function getUserId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(USER_KEY);
}

export function clearSession() {
  localStorage.removeItem(USER_KEY);
}
