import { esc, safeUrl, qs } from "../utils/dom.js";
import { sectionShell } from "../components/sectionShell.js";
import { copyText } from "../utils/clipboard.js";
import { showToast } from "../ui/toast.js";

function renderLink([label, text, href]) {
  return `<a href="${esc(safeUrl(href) || "#")}" target="_blank" rel="noopener">${esc(label)} <span>${esc(text)}</span></a>`;
}

export function renderContact(data) {
  return sectionShell("contact", `
    <div class="contact">
      <div class="panel links">
        <button id="cp2" type="button">Email <span>${esc(data.email)}</span></button>
        ${data.links.map(renderLink).join("")}
      </div>
      <form class="panel" id="f">
        <div class="two">
          <input name="n" placeholder="Your name" required>
          <input name="e" type="email" placeholder="Your email" required>
        </div>
        <input name="s" placeholder="Subject" required>
        <textarea name="m" placeholder="Message" required></textarea>
        <button class="btn" type="submit">Send Message</button>
      </form>
    </div>`);
}

export function mountContact(data) {
  qs("#cp2").addEventListener("click", () => copyText(data.email, "Email copied"));

  qs("#f").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const subject = encodeURIComponent(form.s.value);
    const body = encodeURIComponent(`${form.m.value}\n\n— ${form.n.value} (${form.e.value})`);
    window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
    showToast("Opening your email app…");
  });
}
