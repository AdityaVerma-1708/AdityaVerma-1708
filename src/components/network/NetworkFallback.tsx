import { NETWORK_LAYERS } from '../../data/networkLayers';
import type { NetworkLayerId } from '../../types/portfolio';

interface NetworkFallbackProps {
  selectedLayerId: NetworkLayerId | null;
  hoveredLayerId: NetworkLayerId | null;
  theme: 'dark' | 'light';
  onHoverLayer: (id: NetworkLayerId | null) => void;
  onSelectLayer: (id: NetworkLayerId) => void;
  reason?: string;
}

export function NetworkFallback({
  selectedLayerId,
  hoveredLayerId,
  theme,
  onHoverLayer,
  onSelectLayer,
  reason,
}: NetworkFallbackProps) {
  const isLight = theme === 'light';

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[var(--bg-surface)] bg-network-grid p-6">
      <div className="relative w-full max-w-[440px]">
        <svg
          viewBox="0 0 440 420"
          className="h-auto w-full"
          role="img"
          aria-label="Conceptual four-layer engineering network architecture"
        >
          {/* Vertical backbone links */}
          <line
            x1="220"
            y1="78"
            x2="220"
            y2="342"
            stroke={isLight ? '#58656A' : '#586B66'}
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <line
            x1="128"
            y1="95"
            x2="128"
            y2="328"
            stroke={isLight ? '#7C898E' : '#43534F'}
            strokeWidth="1"
          />
          <line
            x1="312"
            y1="95"
            x2="312"
            y2="328"
            stroke={isLight ? '#7C898E' : '#43534F'}
            strokeWidth="1"
          />

          {NETWORK_LAYERS.map((layer, idx) => {
            const y = 78 + idx * 84;
            const isSelected = selectedLayerId === layer.id;
            const isHovered = hoveredLayerId === layer.id;
            const isActive = isSelected || isHovered;
            const opacity = selectedLayerId && !isSelected ? 0.45 : 1;

            return (
              <g
                key={layer.id}
                transform={`translate(0, ${y})`}
                className="cursor-pointer transition-opacity duration-200"
                style={{ opacity }}
                onMouseEnter={() => onHoverLayer(layer.id)}
                onMouseLeave={() => onHoverLayer(null)}
                onClick={() => onSelectLayer(layer.id)}
              >
                <polygon
                  points="220,-34 380,0 220,34 60,0"
                  fill={isLight ? '#C6CDD0' : '#36423F'}
                  fillOpacity={isActive ? 0.96 : 0.88}
                  stroke={layer.color}
                  strokeWidth={isActive ? 1.8 : 1.1}
                  strokeOpacity={isActive ? 1 : 0.65}
                />
                <line
                  x1="128"
                  y1="0"
                  x2="312"
                  y2="0"
                  stroke={layer.color}
                  strokeOpacity={0.35}
                  strokeWidth="1"
                />
                <circle cx="220" cy="0" r={isActive ? 6.5 : 5} fill={layer.color} />
                <circle
                  cx="128"
                  cy="0"
                  r="3.5"
                  fill={isLight ? layer.color : layer.glowColor}
                  fillOpacity="0.85"
                />
                <circle
                  cx="312"
                  cy="0"
                  r="3.5"
                  fill={isLight ? layer.color : layer.glowColor}
                  fillOpacity="0.85"
                />
                <text
                  x="220"
                  y="-11"
                  textAnchor="middle"
                  fill={isLight ? '#12181B' : '#F2F7F5'}
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Outfit, sans-serif"
                >
                  {layer.index}. {layer.shortTitle}
                </text>
              </g>
            );
          })}
        </svg>
        {reason && (
          <p className="mt-2 text-center text-xs text-[var(--ink-secondary)]">
            {reason}
          </p>
        )}
      </div>
    </div>
  );
}
