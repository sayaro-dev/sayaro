import { TAGLINE, WORDMARK } from "./Logo";

// Runs before the first paint, so the page never flashes ahead of the logo. Without JavaScript
// (or storage) the intro stays hidden and the site just opens.
const START = `try{if(!sessionStorage.introSeen&&!location.pathname.startsWith("/studio")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){sessionStorage.introSeen="1";document.documentElement.dataset.intro="play"}}catch(e){}`;

/** The logo drawing itself on petrol, once per visit. Timing lives in globals.css under "Logo intro". */
export function LogoIntro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: START }} />
      <div className="logo-intro" aria-hidden="true">
        <svg viewBox="0 0 159.51 162.13">
          {/* The mark's outlines as single strokes, so they can be drawn */}
          <g
            transform="translate(29.26 0)"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.9"
            strokeMiterlimit="10"
          >
            <path className="intro-line" pathLength="1" d="M50 2.755L97.245 50L50 97.245L2.755 50Z" />
            <path className="intro-line [animation-delay:.45s]" pathLength="1" d="M50 50L32.755 32.76L50 15.515L67.245 32.76Z" />
            <path className="intro-line [animation-delay:.45s]" pathLength="1" d="M50 50L67.245 67.24L50 84.485L32.755 67.24Z" />
            <path className="intro-bar" d="M50 15.51V84.49" />
          </g>
          <path
            className="intro-word"
            fill="currentColor"
            fillRule="evenodd"
            transform="translate(-2.69 142) scale(0.11715)"
            d={WORDMARK}
          />
          <g className="intro-tagline" fill="currentColor">
            <path fillRule="evenodd" transform="translate(17.11 161.13) scale(0.00893)" d={TAGLINE} />
            <rect y="157.61" width="11.89" height="0.8" />
            <rect x="146.62" y="157.61" width="11.89" height="0.8" />
          </g>
        </svg>
      </div>
    </>
  );
}
