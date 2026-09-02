interface Props {
  label: string
  sublabel: string
  accent: 'red' | 'blue' | 'neutral'
}

export default function Reticle({ label, sublabel, accent }: Props) {
  return (
    <div className={`reticle reticle--${accent}`} aria-hidden="true">
      <span className="reticle__corner reticle__corner--tl" />
      <span className="reticle__corner reticle__corner--tr" />
      <span className="reticle__corner reticle__corner--bl" />
      <span className="reticle__corner reticle__corner--br" />
      <div className="reticle__readout">
        <span className="reticle__dot" />
        <div className="reticle__readout-text">
          <span className="reticle__label">{label}</span>
          <span className="reticle__sublabel">{sublabel}</span>
        </div>
      </div>
    </div>
  )
}
