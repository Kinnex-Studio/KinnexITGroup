/**
 * Network Pulse — a site-wide visual motif of glowing teal connection lines and pulse dots.
 * Used as a background layer to reinforce the "always-on infrastructure" brand identity.
 */
export function NetworkPulseBackground({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        className="absolute inset-0 w-full h-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        {/* Horizontal topology lines */}
        <line x1="0%" y1="30%" x2="100%" y2="30%" stroke="#00B4D8" strokeWidth="0.5" strokeDasharray="8 12" opacity="0.3" />
        <line x1="0%" y1="70%" x2="100%" y2="70%" stroke="#00B4D8" strokeWidth="0.5" strokeDasharray="8 12" opacity="0.2" />
        {/* Diagonal paths */}
        <line x1="10%" y1="0%" x2="40%" y2="100%" stroke="#00B4D8" strokeWidth="0.4" strokeDasharray="4 16" opacity="0.15" />
        <line x1="60%" y1="0%" x2="90%" y2="100%" stroke="#00B4D8" strokeWidth="0.4" strokeDasharray="4 16" opacity="0.15" />
        <line x1="80%" y1="0%" x2="50%" y2="100%" stroke="#00B4D8" strokeWidth="0.4" strokeDasharray="4 16" opacity="0.1" />
        {/* Nodes */}
        <circle cx="25%" cy="30%" r="3" fill="#00B4D8" opacity="0.6">
          <animate attributeName="opacity" values="0.6;0.2;0.6" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="75%" cy="30%" r="2.5" fill="#00B4D8" opacity="0.4">
          <animate attributeName="opacity" values="0.4;0.1;0.4" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="50%" cy="70%" r="3" fill="#00B4D8" opacity="0.5">
          <animate attributeName="opacity" values="0.5;0.15;0.5" dur="3.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="15%" cy="70%" r="2" fill="#00B4D8" opacity="0.3">
          <animate attributeName="opacity" values="0.3;0.1;0.3" dur="5s" repeatCount="indefinite" />
        </circle>
        <circle cx="85%" cy="50%" r="2.5" fill="#00B4D8" opacity="0.4">
          <animate attributeName="opacity" values="0.4;0.15;0.4" dur="4.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="40%" cy="50%" r="2" fill="#00B4D8" opacity="0.35">
          <animate attributeName="opacity" values="0.35;0.1;0.35" dur="3.8s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

export function NetworkPulseHero({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        {/* Dense network for hero sections */}
        <line x1="5%" y1="20%" x2="35%" y2="80%" stroke="#00B4D8" strokeWidth="0.6" opacity="0.2" />
        <line x1="35%" y1="80%" x2="65%" y2="40%" stroke="#00B4D8" strokeWidth="0.6" opacity="0.2" />
        <line x1="65%" y1="40%" x2="95%" y2="75%" stroke="#00B4D8" strokeWidth="0.6" opacity="0.2" />
        <line x1="20%" y1="10%" x2="50%" y2="60%" stroke="#00B4D8" strokeWidth="0.4" opacity="0.15" />
        <line x1="50%" y1="60%" x2="80%" y2="20%" stroke="#00B4D8" strokeWidth="0.4" opacity="0.15" />
        <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="#00B4D8" strokeWidth="0.3" strokeDasharray="6 10" opacity="0.1" />
        {/* Glowing nodes at intersections */}
        <circle cx="5%" cy="20%" r="4" fill="#00B4D8" opacity="0.5">
          <animate attributeName="r" values="4;5;4" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.5;0.3;0.5" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="35%" cy="80%" r="3.5" fill="#00B4D8" opacity="0.4">
          <animate attributeName="r" values="3.5;4.5;3.5" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.4;0.2;0.4" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="65%" cy="40%" r="4" fill="#00B4D8" opacity="0.45">
          <animate attributeName="r" values="4;5;4" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.45;0.2;0.45" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="95%" cy="75%" r="3" fill="#00B4D8" opacity="0.35">
          <animate attributeName="r" values="3;4;3" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.35;0.15;0.35" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="50%" cy="60%" r="3" fill="#00B4D8" opacity="0.4">
          <animate attributeName="r" values="3;4;3" dur="3.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.4;0.2;0.4" dur="3.2s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}
