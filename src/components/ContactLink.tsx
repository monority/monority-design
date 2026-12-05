export const CONTACT_EMAIL = 'contact@monority.dev'

export interface ContactLinkProps {
  email?: string
  label?: string
  className?: string
}

/**
 * Lien mailto réutilisable vers l'adresse de contact officielle.
 */
export function ContactLink({
  email = CONTACT_EMAIL,
  label,
  className,
}: ContactLinkProps) {
  const classes = className ? `mn-contact-link ${className}` : 'mn-contact-link'

  return (
    <a href={`mailto:${email}`} className={classes}>
      {label ?? email}
    </a>
  )
}
