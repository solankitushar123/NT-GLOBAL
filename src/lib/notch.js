// Generates a CSS mask that cuts a circular "notch" out of one corner of an
// element — the tab-shaped cutout used on the hero/category cards. Built with
// a plain radial-gradient mask (no SVG needed): a circle centered exactly on
// the target corner is composited out of an otherwise solid mask, leaving a
// quarter-circle bite taken out of that corner.
export function notchMask(corner = 'top-right', size = 56) {
  const posMap = {
    'top-right': 'top right',
    'top-left': 'top left',
    'bottom-right': 'bottom right',
    'bottom-left': 'bottom left',
  };
  const pos = posMap[corner] || posMap['top-right'];
  const gradient = `radial-gradient(circle ${size / 2}px at ${pos}, transparent 99%, black 100%) ${pos} / ${size}px ${size}px no-repeat, linear-gradient(black, black)`;
  return {
    WebkitMaskImage: gradient,
    WebkitMaskComposite: 'source-out',
    maskImage: gradient,
    maskComposite: 'exclude',
  };
}
