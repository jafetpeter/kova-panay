export interface ElevationStop {
  pathFrac: number;
  elevationM: number;
}

export function interpolateElevation(
  progress: number,
  stops: ReadonlyArray<ElevationStop>
): number {
  if (stops.length === 0) return 0;
  const clamped = Number.isFinite(progress)
    ? Math.max(0, Math.min(1, progress))
    : 0;

  if (clamped <= stops[0].pathFrac) {
    return Math.round(stops[0].elevationM);
  }
  const last = stops[stops.length - 1];
  if (clamped >= last.pathFrac) {
    return Math.round(last.elevationM);
  }

  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (clamped >= a.pathFrac && clamped <= b.pathFrac) {
      const span = b.pathFrac - a.pathFrac;
      if (span <= 0) return Math.round(a.elevationM);
      const t = (clamped - a.pathFrac) / span;
      return Math.round(a.elevationM + (b.elevationM - a.elevationM) * t);
    }
  }

  return Math.round(last.elevationM);
}

export function buildElevationSvgPath(
  stops: ReadonlyArray<ElevationStop>,
  width: number,
  height: number,
  padY = 6
): {
  linePath: string;
  areaPath: string;
  points: Array<{ x: number; y: number }>;
  maxElevation: number;
} {
  if (stops.length === 0) {
    return {
      linePath: '',
      areaPath: '',
      points: [],
      maxElevation: 1,
    };
  }

  const maxElevation = Math.max(...stops.map((s) => s.elevationM), 1);
  const usableH = Math.max(1, height - padY * 2);

  const points = stops.map((s) => {
    const x = Number((s.pathFrac * width).toFixed(1));
    const y = Number(
      (height - padY - (s.elevationM / maxElevation) * usableH).toFixed(1)
    );
    return { x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`)
    .join(' ');

  const first = points[0];
  const last = points[points.length - 1];
  const areaPath = `${linePath} L${last.x},${height} L${first.x},${height} Z`;

  return { linePath, areaPath, points, maxElevation };
}

export function getHubStamp(hubName: string): string {
  const lower = (hubName || '').toLowerCase();
  if (lower.includes('cabatuan') || (lower.includes('iloilo') && lower.includes('airport'))) {
    return 'ILO · CABATUAN';
  }
  if (lower.includes('megaworld') || lower.includes('business park')) {
    return 'ILO · MEGAWORLD';
  }
  if (lower.includes('roxas') || lower.includes('capiz')) {
    return 'ROX · CAPIZ';
  }
  if (lower.includes('caticlan') || lower.includes('kalibo')) {
    return 'MPH · CATICLAN';
  }
  return 'PANAY · HUB';
}
