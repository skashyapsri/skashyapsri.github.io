import { useEffect, useState } from "react";
import { EMAIL } from "../data/content";

const NEEDS = ["A new AI product", "Someone to lead engineering", "A hard data problem", "A role on your team", "A workshop or talk", "Something else"];

/** Writes the message here, then hands it to whichever mail service the visitor uses. Works with no mail app installed. */
export default function Contact() {
  const [need, setNeed] = useState(NEEDS[0]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [said, setSaid] = useState("");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as Element).closest<HTMLElement>("[data-need]");
      if (!t) return;
      setNeed(NEEDS[Number(t.dataset.need)]);
      setTimeout(() => document.getElementById("c-text")?.focus({ preventScroll: true }), 600);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const subject = `${need}${name ? `, from ${name}` : ""}`;
  const body = `Hi Srikrishna,\n\n${text || "I'd like to talk about a project."}\n\n${name}`.trim();
  const q = encodeURIComponent;
  const copy = async (value: string, label: string) => {
    try { await navigator.clipboard.writeText(value); setSaid(`${label} copied`); }
    catch { setSaid(`Copying is blocked here. The address is ${EMAIL}`); }
  };

  return (
    <div className="contact-grid">
      <form onSubmit={(e) => { e.preventDefault(); window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${q(EMAIL)}&su=${q(subject)}&body=${q(body)}`, "_blank", "noopener"); }}>
        <fieldset><legend>What do you need?</legend>{NEEDS.map((n) => <label key={n} className="pill"><input type="radio" name="need" checked={need === n} onChange={() => setNeed(n)} />{n}</label>)}</fieldset>
        <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
        <label>Your message<textarea id="c-text" rows={5} value={text} onChange={(e) => setText(e.target.value)} placeholder="The project or role, where it stands, and when you need someone" /></label>
        <div className="c-act">
          <button className="btn" type="submit" data-ev="contact_gmail">Send with Gmail</button>
          <a className="btn line" href={`mailto:${EMAIL}?subject=${q(subject)}&body=${q(body)}`} data-ev="contact_mailapp">Use my mail app</a>
          <button className="btn line" type="button" onClick={() => copy(`To: ${EMAIL}\nSubject: ${subject}\n\n${body}`, "Message")} data-ev="contact_copy_message">Copy message</button>
        </div>
      </form>
      <aside>
        <p>Or write to me directly</p>
        <p className="c-mail">{EMAIL}</p>
        <button className="btn" type="button" onClick={() => copy(EMAIL, "Email address")} data-ev="contact_copy_email">Copy email address</button>
        <p className="c-said" role="status">{said}</p>
        <a href="https://www.linkedin.com/in/srikrishna-s-kashyap/" target="_blank" rel="noopener" data-ev="contact_linkedin">Message me on LinkedIn</a>
      </aside>
    </div>
  );
}
