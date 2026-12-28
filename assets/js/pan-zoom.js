/* Moves the view around a picture as text boxes scroll past it.
   Used by _includes/scrollybox/pan-zoom.html, which explains the options. */
(() => {
  if (window.panZoomReady) return; // the include may appear twice on a page
  window.panZoomReady = true;

  const lessMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // A smooth path between two views, pulling back when they are far apart.
  // After van Wijk and Nuij, "Smooth and efficient zooming and panning" (2003).
  function travel([x0, y0, w0], [x1, y1, w1], t) {
    const dx = x1 - x0, dy = y1 - y0, d2 = dx * dx + dy * dy, d = Math.sqrt(d2);
    if (d < 1e-6 * w0) return [x0 + t * dx, y0 + t * dy, w0 * Math.exp(t * Math.log(w1 / w0))];
    const rho2 = 1.4; // lower keeps the view closer; higher pulls back further
    const rho = Math.sqrt(rho2), rho4 = rho2 * rho2;
    const b0 = (w1 * w1 - w0 * w0 + rho4 * d2) / (2 * w0 * rho2 * d);
    const b1 = (w1 * w1 - w0 * w0 - rho4 * d2) / (2 * w1 * rho2 * d);
    const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0);
    const r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
    const s = t * (r1 - r0);
    const u = w0 / (rho2 * d) * (Math.cosh(r0) * Math.tanh(s + r0) - Math.sinh(r0));
    return [x0 + u * dx, y0 + u * dy, w0 * Math.cosh(r0) / Math.cosh(s + r0)];
  }

  function start(tour) {
    const stage = tour.querySelector('.pan-zoom__stage');
    const first = stage.querySelector('img');
    const canvas = stage.querySelector('canvas');
    const pen = canvas.getContext('2d');
    const steps = [...tour.querySelectorAll('.pan-zoom__step')].map(el => ({
      box: el.querySelector('.bg-text-box'),
      area: el.dataset.area.trim().split(/\s+/).map(Number),
      left: el.dataset.side === 'left',
      src: el.dataset.image
    }));
    if (!pen || !steps.length) return;

    const pictures = { '': first };
    let queued = false;
    const queue = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; draw(); });
    };
    steps.forEach(({ src }) => {
      if (src in pictures) return;
      const picture = new Image();
      picture.onload = queue;
      picture.src = src;
      pictures[src] = picture;
    });
    const ready = src => pictures[src].complete && pictures[src].naturalWidth ? pictures[src] : first;

    function draw() {
      const view = stage.getBoundingClientRect();
      if (view.bottom < 0 || view.top > innerHeight || !first.naturalWidth) return;
      const wide = view.width, high = view.height;
      const dots = Math.min(devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(wide * dots) || canvas.height !== Math.round(high * dots)) {
        canvas.width = Math.round(wide * dots);
        canvas.height = Math.round(high * dots);
      }

      // On a wide screen the text box sits beside the open part of the stage.
      // On a phone the picture has the whole stage and the boxes pass below it.
      const boxes = steps.map(step => step.box.getBoundingClientRect());
      const beside = boxes[0].width < wide * .5;
      const margin = Math.min(wide, high) * .04;

      // Hold still while a box is in the middle; travel while it leaves.
      const middle = beside ? view.top + high / 2 : (view.bottom + innerHeight) / 2;
      const centers = boxes.map(box => box.top + box.height / 2);
      let i = 0;
      while (i < steps.length - 1 && centers[i + 1] <= middle) i++;
      const from = steps[i], to = steps[Math.min(i + 1, steps.length - 1)];
      let t = 0;
      if (to !== from) {
        t = (middle - centers[i]) / (centers[i + 1] - centers[i]);
        t = Math.min(1, Math.max(0, (t - .22) / .56));
        t = lessMotion.matches ? Math.round(t) : t * t * (3 - 2 * t);
      }

      // Each view: the point of the picture at the center of the stage, and how
      // much of the picture the stage shows across.
      const W = first.naturalWidth, H = first.naturalHeight;
      const aim = ({ area: [left, top, width, height], left: boxOnLeft, box }) => {
        const room = box.getBoundingClientRect();
        const start = beside && boxOnLeft ? room.right - view.left : 0;
        const end = beside && !boxOnLeft ? room.left - view.left : wide;
        const scale = Math.min((end - start - margin * 2) / (width / 100 * W), (high - margin * 2) / (height / 100 * H));
        let x = (left + width / 2) / 100 * W + (wide - start - end) / 2 / scale;
        let y = (top + height / 2) / 100 * H;
        // In a close-up, let the picture run to the edges instead of leaving a gap.
        const halfWide = wide / scale / 2, halfHigh = high / scale / 2;
        if (halfHigh * 2 <= H) y = Math.min(H - halfHigh, Math.max(halfHigh, y));
        if (halfWide * 2 <= W) {
          if (!beside || !boxOnLeft) x = Math.max(halfWide, x);
          if (!beside || boxOnLeft) x = Math.min(W - halfWide, x);
        }
        return [x, y, wide / scale];
      };
      const [x, y, across] = travel(aim(from), aim(to), t);
      const scale = wide / across;

      pen.setTransform(dots, 0, 0, dots, 0, 0);
      pen.clearRect(0, 0, wide, high);
      pen.imageSmoothingQuality = 'high';
      const place = [wide / 2 - x * scale, high / 2 - y * scale, W * scale, H * scale];
      pen.globalAlpha = 1;
      pen.drawImage(ready(from.src), ...place);
      if (to.src !== from.src && t > 0) {
        pen.globalAlpha = t;
        pen.drawImage(ready(to.src), ...place);
        pen.globalAlpha = 1;
      }
    }

    tour.classList.add('pan-zoom--moving');
    first.addEventListener('load', queue);
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    lessMotion.addEventListener('change', queue);
    new ResizeObserver(queue).observe(stage);
    queue();
  }

  document.querySelectorAll('.pan-zoom').forEach(start);
})();
