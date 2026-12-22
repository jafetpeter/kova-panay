import { formatPeso, type SavedPass } from '@/data/fleet';
import { buildSerialBars, wrapCanvasText } from '@/lib/passFormat';
import { getHubStamp } from '@/lib/routeTelemetry';

const CANVAS_W = 1080;
const CANVAS_H = 1350;

export async function downloadPassPng(pass: SavedPass): Promise<boolean> {
  if (typeof document === 'undefined') return false;

  try {
    if (document.fonts?.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 400)),
      ]);
    }
  } catch {
    // Proceed with fallback fonts if font loading fails
  }

  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  const displayFont = '"Space Grotesk", Arial, sans-serif';
  const bodyFont = '"DM Sans", Arial, sans-serif';

  // Warm limestone backdrop
  ctx.fillStyle = '#EAE6DE';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Outer card frame
  const cardX = 72;
  const cardY = 72;
  const cardW = 936;
  const cardH = 1206;
  const stubH = 290;
  const perfY = cardY + stubH;

  // Dark asphalt top stub
  ctx.fillStyle = '#151513';
  ctx.fillRect(cardX, cardY, cardW, stubH);

  // Warm surface lower body
  ctx.fillStyle = '#F4F1EA';
  ctx.fillRect(cardX, perfY, cardW, cardH - stubH);

  // Subtle card hairline border
  ctx.strokeStyle = 'rgba(21, 21, 19, 0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(cardX, cardY, cardW, cardH);

  // Top stub branding
  ctx.textBaseline = 'top';
  ctx.font = `700 42px ${displayFont}`;
  ctx.fillStyle = '#F4F1EA';
  ctx.fillText('KOVA', cardX + 56, cardY + 46);
  const kovaW = ctx.measureText('KOVA').width;
  ctx.fillStyle = '#E05A2B';
  ctx.fillText('.', cardX + 56 + kovaW, cardY + 46);

  // Hub stamp (right-aligned)
  const stamp = getHubStamp(pass.hubName || '');
  ctx.textAlign = 'right';
  ctx.font = `700 24px ${bodyFont}`;
  ctx.fillStyle = 'rgba(244, 241, 234, 0.78)';
  ctx.fillText(stamp, cardX + cardW - 56, cardY + 56);

  // Stub subtitle & pass code
  ctx.textAlign = 'left';
  ctx.font = `700 20px ${bodyFont}`;
  ctx.fillStyle = 'rgba(244, 241, 234, 0.56)';
  ctx.fillText('WESTERN VISAYAS · PANAY KEY PASS', cardX + 56, cardY + 128);

  ctx.font = `700 102px ${displayFont}`;
  ctx.fillStyle = '#E05A2B';
  ctx.fillText(pass.code || 'KV-0000', cardX + 52, cardY + 162);

  // Perforated dashed divider + semicircular cutouts
  ctx.save();
  ctx.strokeStyle = 'rgba(21, 21, 19, 0.25)';
  ctx.lineWidth = 3;
  ctx.setLineDash([12, 12]);
  ctx.beginPath();
  ctx.moveTo(cardX + 34, perfY);
  ctx.lineTo(cardX + cardW - 34, perfY);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#EAE6DE';
  ctx.beginPath();
  ctx.arc(cardX, perfY, 22, -Math.PI / 2, Math.PI / 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cardX + cardW, perfY, 22, Math.PI / 2, (Math.PI * 3) / 2);
  ctx.fill();

  // Lower body fields
  const left = cardX + 56;
  const right = cardX + cardW - 56;
  let y = perfY + 54;

  // Vehicle & mode
  ctx.font = `700 18px ${bodyFont}`;
  ctx.fillStyle = '#C84B24';
  ctx.fillText((pass.mode || 'Self-Drive').toUpperCase(), left, y);
  y += 32;

  ctx.font = `700 54px ${displayFont}`;
  ctx.fillStyle = '#151513';
  const vehicleLines = wrapCanvasText(pass.vehicleName || 'KOVA Vehicle', 24, 2);
  vehicleLines.forEach((line) => {
    ctx.fillText(line, left, y);
    y += 58;
  });

  y += 18;
  ctx.strokeStyle = 'rgba(21, 21, 19, 0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(left, y);
  ctx.lineTo(right, y);
  ctx.stroke();
  y += 32;

  // Guest name
  ctx.font = `700 17px ${bodyFont}`;
  ctx.fillStyle = '#5C5951';
  ctx.fillText('GUEST DRIVER', left, y);
  y += 28;
  ctx.font = `600 32px ${bodyFont}`;
  ctx.fillStyle = '#151513';
  wrapCanvasText(pass.guestName || 'Guest Driver', 30, 2).forEach((line) => {
    ctx.fillText(line, left, y);
    y += 40;
  });

  y += 20;

  // Dates & duration
  ctx.font = `700 17px ${bodyFont}`;
  ctx.fillStyle = '#5C5951';
  ctx.fillText('DATES & DURATION', left, y);
  y += 28;
  ctx.font = `600 30px ${bodyFont}`;
  ctx.fillStyle = '#151513';
  const dayLabel = pass.days === 1 ? '1 day' : `${pass.days} days`;
  ctx.fillText(`${pass.startDate} → ${pass.endDate}  (${dayLabel})`, left, y);
  y += 56;

  // Handoff hub
  ctx.font = `700 17px ${bodyFont}`;
  ctx.fillStyle = '#5C5951';
  ctx.fillText('HANDOFF HUB', left, y);
  y += 28;
  ctx.font = `600 28px ${bodyFont}`;
  ctx.fillStyle = '#151513';
  wrapCanvasText(pass.hubName || 'Panay Hub', 36, 2).forEach((line) => {
    ctx.fillText(line, left, y);
    y += 36;
  });

  // Optional flight/hotel note
  if (pass.flightNote && pass.flightNote.trim()) {
    y += 14;
    ctx.font = `700 17px ${bodyFont}`;
    ctx.fillStyle = '#5C5951';
    ctx.fillText('ARRIVAL PIN', left, y);
    y += 26;
    ctx.font = `500 26px ${bodyFont}`;
    ctx.fillStyle = '#151513';
    wrapCanvasText(pass.flightNote, 36, 1).forEach((line) => {
      ctx.fillText(line, left, y);
      y += 34;
    });
  }

  // Heavy pricing rule anchored cleanly near bottom
  const totalRuleY = cardY + cardH - 308;
  ctx.strokeStyle = '#151513';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(left, totalRuleY);
  ctx.lineTo(right, totalRuleY);
  ctx.stroke();

  ctx.font = `700 20px ${bodyFont}`;
  ctx.fillStyle = '#151513';
  ctx.fillText('TRIP TOTAL', left, totalRuleY + 26);

  ctx.textAlign = 'right';
  ctx.font = `700 46px ${displayFont}`;
  ctx.fillStyle = '#C84B24';
  ctx.fillText(formatPeso(pass.total), right, totalRuleY + 14);

  ctx.textAlign = 'left';
  ctx.font = `500 20px ${bodyFont}`;
  ctx.fillStyle = '#5C5951';
  ctx.fillText('Refundable deposit (at handoff)', left, totalRuleY + 84);

  ctx.textAlign = 'right';
  ctx.font = `700 22px ${bodyFont}`;
  ctx.fillStyle = '#151513';
  ctx.fillText(formatPeso(pass.deposit), right, totalRuleY + 83);

  // Deterministic serial barcode strip
  const bars = buildSerialBars(pass.code, 42);
  const barY = cardY + cardH - 148;
  const barH = 62;
  const totalUnits = bars.reduce((sum, w) => sum + w + 2, -2);
  const unitW = Math.min(7.5, (right - left) / totalUnits);
  const barcodeTotalW = totalUnits * unitW;
  let bx = left + (right - left - barcodeTotalW) / 2;

  ctx.fillStyle = '#151513';
  bars.forEach((w) => {
    ctx.fillRect(bx, barY, w * unitW, barH);
    bx += (w + 2) * unitW;
  });

  ctx.textAlign = 'center';
  ctx.font = `700 18px ${bodyFont}`;
  ctx.fillStyle = '#5C5951';
  ctx.fillText(
    `KOVA-PANAY-${pass.code || 'KV-0000'} · SIMULATED SHOWCASE PASS`,
    cardX + cardW / 2,
    barY + barH + 18
  );

  // Download PNG via Blob
  return await new Promise<boolean>((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve(false);
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `KOVA-Pass-${pass.code || 'panay'}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      resolve(true);
    }, 'image/png');
  });
}
