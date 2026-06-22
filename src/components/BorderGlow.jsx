import { useRef, useCallback, useEffect } from 'react';
import './BorderGlow.css';

function parseHSL(hslStr) {
  const match = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!match) return { h: 40, s: 80, l: 80 };
  return { h: parseFloat(match[1]), s: parseFloat(match[2]), l: parseFloat(match[3]) };
}

function buildGlowVars(glowColor, intensity) {
  const { h, s, l } = parseHSL(glowColor);
  const base = h + 'deg ' + s + '% ' + l + '%';
  const opacities = [100, 60, 50, 40, 30, 20, 10];
  const keys = ['', '-60', '-50', '-40', '-30', '-20', '-10'];
  const vars = {};
  for (let i = 0; i < opacities.length; i++) {
    vars['--glow-color' + keys[i]] = 'hsl(' + base + ' / ' + Math.min(opacities[i] * intensity, 100) + '%)';
  }
  return vars;
}

const GRADIENT_POSITIONS = ['80% 55%', '69% 34%', '8% 6%', '41% 38%', '86% 85%', '82% 18%', '51% 4%'];
const GRADIENT_KEYS = ['--gradient-one', '--gradient-two', '--gradient-three', '--gradient-four', '--gradient-five', '--gradient-six', '--gradient-seven'];
const COLOR_MAP = [0, 1, 2, 0, 1, 2, 1];

function buildGradientVars(colors) {
  const vars = {};
  for (let i = 0; i < 7; i++) {
    const c = colors[Math.min(COLOR_MAP[i], colors.length - 1)];
    vars[GRADIENT_KEYS[i]] = 'radial-gradient(at ' + GRADIENT_POSITIONS[i] + ', ' + c + ' 0px, transparent 50%)';
  }
  vars['--gradient-base'] = 'linear-gradient(' + colors[0] + ' 0 100%)';
  return vars;
}

function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }

function animateValue({ start = 0, end = 100, duration = 1000, delay = 0, ease = easeOutCubic, onUpdate, onEnd }) {
  const t0 = performance.now() + delay;
  function tick() {
    const elapsed = performance.now() - t0;
    const t = Math.min(elapsed / duration, 1);
    onUpdate(start + (end - start) * ease(t));
    if (t < 1) requestAnimationFrame(tick);
    else if (onEnd) onEnd();
  }
  setTimeout(function () { requestAnimationFrame(tick); }, delay);
}

const BorderGlow = ({
  children,
  className = '',
  edgeSensitivity = 30,
  glowColor = '40 80 80',
  backgroundColor = '#120F17',
  borderRadius = 28,
  glowRadius = 40,
  glowIntensity = 1.0,
  coneSpread = 25,
  animated = false,
  colors = ['#c084fc', '#f472b6', '#38bdf8'],
  fillOpacity = 0.5,
}) => {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const pendingRef = useRef(null);

  const getCenterOfElement = useCallback(function (el) {
    const { width, height } = el.getBoundingClientRect();
    return [width / 2, height / 2];
  }, []);

  const getEdgeProximity = useCallback(function (el, x, y) {
    var _a = getCenterOfElement(el);
    var cx = _a[0], cy = _a[1];
    var dx = x - cx;
    var dy = y - cy;
    var kx = Infinity;
    var ky = Infinity;
    if (dx !== 0) kx = cx / Math.abs(dx);
    if (dy !== 0) ky = cy / Math.abs(dy);
    return Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
  }, [getCenterOfElement]);

  const getCursorAngle = useCallback(function (el, x, y) {
    var _a = getCenterOfElement(el);
    var cx = _a[0], cy = _a[1];
    var dx = x - cx;
    var dy = y - cy;
    if (dx === 0 && dy === 0) return 0;
    var radians = Math.atan2(dy, dx);
    var degrees = radians * (180 / Math.PI) + 90;
    if (degrees < 0) degrees += 360;
    return degrees;
  }, [getCenterOfElement]);

  useEffect(function () {
    var card = cardRef.current;
    if (!card) return;

    var sensitivity = Math.max(0, Math.min(100, edgeSensitivity));
    var cone = Math.max(5, Math.min(45, coneSpread));

    card.style.setProperty('--border-radius', borderRadius + 'px');
    card.style.setProperty('--glow-padding', glowRadius + 'px');
    card.style.setProperty('--edge-sensitivity', sensitivity.toString());
    card.style.setProperty('--color-sensitivity', Math.max(sensitivity - 20, 0).toString());
    card.style.setProperty('--cone-spread', cone.toString());
    card.style.setProperty('--fill-opacity', fillOpacity.toString());
    card.style.setProperty('background-color', backgroundColor);

    var glowVars = buildGlowVars(glowColor, glowIntensity);
    for (var key in glowVars) {
      card.style.setProperty(key, glowVars[key]);
    }

    var gradientVars = buildGradientVars(colors);
    for (var key in gradientVars) {
      card.style.setProperty(key, gradientVars[key]);
    }

    // Throttled mousemove via requestAnimationFrame
    function handleMouseMove(e) {
      var rect = card.getBoundingClientRect();
      pendingRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(function () {
          rafRef.current = null;
          if (!pendingRef.current) return;
          var coords = pendingRef.current;
          pendingRef.current = null;
          var proximity = getEdgeProximity(card, coords.x, coords.y);
          var angle = getCursorAngle(card, coords.x, coords.y);
          card.style.setProperty('--edge-proximity', (proximity * 100).toString());
          card.style.setProperty('--cursor-angle', angle + 'deg');
        });
      }
    }

    function handleMouseLeave() {
      if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
      pendingRef.current = null;
      card.style.setProperty('--edge-proximity', '0');
    }

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    if (animated) {
      animateValue({
        start: 100,
        end: 0,
        duration: 800,
        delay: 200,
        onUpdate: function (val) {
          card.style.setProperty('--edge-proximity', val.toString());
        },
      });
    }

    return function () {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [edgeSensitivity, glowColor, backgroundColor, borderRadius, glowRadius, glowIntensity, coneSpread, animated, colors, fillOpacity, getEdgeProximity, getCursorAngle]);

  return (
    <div ref={cardRef} className={'border-glow-card' + (className ? ' ' + className : '')}>
      <div className="edge-light" />
      <div className="border-glow-inner">{children}</div>
    </div>
  );
};

export default BorderGlow;
