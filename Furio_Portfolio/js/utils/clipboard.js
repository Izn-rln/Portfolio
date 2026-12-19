import { showToast } from "../ui/toast.js";

export async function copyText(text, message = "Copied") {
  try {
    await navigator.clipboard.writeText(text);
    showToast(message);
  } catch (error) {
    showToast(text);
  }
}
