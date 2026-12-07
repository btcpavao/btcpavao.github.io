import { ArrowDownUp, Wifi, WifiOff } from "lucide-react"

export function CustodyArchitecture() {
  return (
    <figure className="custody-architecture">
      <figcaption>Default reference architecture</figcaption>
      <div className="custody-architecture__roles">
        <section className="custody-architecture__role">
          <Wifi aria-hidden="true" />
          <h3>Online</h3>
          <ul>
            <li>Ordinary computer reserved for this job</li>
            <li>Debian Stable</li>
            <li>Core node: checks Bitcoin history</li>
            <li>Watch-only wallet: tracks payments</li>
            <li>No private keys for spending savings</li>
            <li>Prepares proposals and sends signed payments</li>
          </ul>
        </section>
        <div className="custody-architecture__transfer">
          <ArrowDownUp aria-hidden="true" />
          <span>PSBT payment files, checked at each transfer</span>
        </div>
        <section className="custody-architecture__role custody-architecture__role--offline">
          <WifiOff aria-hidden="true" />
          <h3>Offline</h3>
          <ul>
            <li>Ordinary computer reserved for this job</li>
            <li>Debian Stable</li>
            <li>Bitcoin Core</li>
            <li>Private-key wallet protected by a password</li>
            <li>No blockchain download needed</li>
            <li>Approves payments without a network</li>
          </ul>
        </section>
      </div>
      <details className="custody-architecture__optional">
        <summary>Optional offline environment</summary>
        <p>
          Tails starts from a verified USB drive on a supported computer. It can
          reduce what the operating system keeps after a session. Choose it only
          when that helps with a risk you need to address. Core still signs the
          payments. Tails cannot make altered hardware trustworthy.
        </p>
      </details>
    </figure>
  )
}
