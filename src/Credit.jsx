// Small "Crafted by Zetron Tech" credit at the very bottom: opens a WhatsApp chat with Zetron Tech.
const MSG = "Hi Zetron Tech! I saw this digital wedding invitation and I'd like to know more about your wedding cards."
export const ZETRON_WHATSAPP = 'https://wa.me/918075988090?text=' + encodeURIComponent(MSG)

export default function Credit() {
  return (
    <a
      href={ZETRON_WHATSAPP}
      target="_blank"
      rel="noreferrer"
      aria-label="Crafted by Zetron Tech, chat on WhatsApp"
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7, color: 'inherit', textDecoration: 'none' }}
    >
      <span>Crafted by</span>
      <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true" style={{ display: 'inline-block' }}>
        <use href="#i-whatsapp" />
      </svg>
      <span>Zetron Tech</span>
    </a>
  )
}
