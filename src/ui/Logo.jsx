/** The SAAP wordmark. logo-saap.webp is public/logo.png without its empty margins. */
export default function Logo({ alt = '', className = '' }) {
  return <img src="/logo-saap.webp" width="558" height="198" alt={alt} className={`h-auto max-w-none ${className}`} />
}
