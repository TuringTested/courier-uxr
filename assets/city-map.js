(() => {
  'use strict';

  // Original illustrative street grid and building shapes. Coordinates are local
  // design units; the routes demonstrate the prototype and are not directions.
  const bounds = [1500, 960];
  const papers = ['#dce5ec', '#dfe7ed', '#e0e6ec', '#d9e3ea', '#e4e9ee', '#dae2e9'];
  function project([avenue, street]) {
    return [620 + 82 * avenue + 60 * street, 580 + 57 * avenue - 83 * street];
  }

  const library = [0.16, 0];
  const broad = [1, 3.45];
  const concertHall = [1, 4.22];
  const market = [3, 2.04];
  const places = new Map([
    ['Los Angeles Central Library', project(library)],
    ['The Broad', project(broad)],
    ['Walt Disney Concert Hall', project(concertHall)],
    ['Grand Central Market', project(market)],
  ]);

  // Every segment runs along one of the rendered streets. Opposite trips use
  // the reverse of the same path, including the segment to each entrance.
  const libraryToBroad = [library, [-2, 0], [-2, 1], [0, 1], [0, 2], [1, 2], broad];
  const routes = new Map([
    ['0-1', libraryToBroad],
    ['0-2', [...libraryToBroad, concertHall]],
    ['0-3', [library, [1, 0], [1, 1], [3, 1], market]],
    ['1-2', [broad, concertHall]],
    ['1-3', [broad, [1, 2], [3, 2], market]],
    ['2-3', [concertHall, [1, 4], [3, 4], market]],
  ]);
  const nameOrder = Array.from(places.keys());

  function routeBetween(from, to) {
    const first = nameOrder.indexOf(from);
    const last = nameOrder.indexOf(to);
    const active = routes.get(Math.min(first, last) + '-' + Math.max(first, last));
    return (first < last ? active : active.slice().reverse()).map(project);
  }

  const parks = new Map([
    ['-1,-1', 'Library gardens'],
    ['2,-1', 'Pershing Square'],
    ['1,5', 'Grand Park'],
    ['-4,3', ''],
  ]);
  const avenueNames = new Map([
    [-2, 'S Figueroa St'], [-1, 'S Flower St'], [0, 'S Hope St'],
    [1, 'S Grand Ave'], [2, 'S Olive St'], [3, 'S Broadway'], [4, 'S Spring St'], [5, 'S Main St'],
  ]);
  const streetNames = new Map([
    [-3, 'W 8th St'], [-2, 'W 7th St'], [-1, 'W 6th St'], [0, 'W 5th St'],
    [1, 'W 4th St'], [2, 'W 3rd St'], [3, 'W 2nd St'], [4, 'W 1st St'], [5, 'W Temple St'],
  ]);
  const districts = [
    ['BUNKER HILL', 0.05, 3.65], ['FINANCIAL DISTRICT', -0.6, -1.8],
    ['HISTORIC CORE', 4.2, 0.55], ['CIVIC CENTER', 4.15, 5.25], ['CITY WEST', -5.4, 1.4],
  ];
  const sights = [
    ['Central Library', 0.15, -0.17], ['The Broad', 0.78, 3.53],
    ['Walt Disney Concert Hall', 0.65, 4.47], ['Grand Central Market', 2.86, 2.15],
    ['MOCA Grand Avenue', 1.4, 2.98], ['California Plaza', 1.5, 2.4],
    ['Angels Flight', 2.27, 2.12], ['City Hall', 4.45, 5.82],
    ['U.S. Bank Tower', 0.45, 0.52], ['Bradbury Building', 3.49, 1.83],
    ['7th Street / Metro Center', -1.75, -1.92],
  ];

  function footprint(avenue, street, u, v, width, depth, shape) {
    const corners = [[u, v], [u + width, v], [u + width, v + depth]];
    if (shape === 1) {
      corners.push([u + width * 0.35, v + depth], [u + width * 0.35, v + depth * 0.62], [u, v + depth * 0.62]);
    } else {
      corners.push([u, v + depth]);
    }
    return corners.map(([x, y]) => project([avenue + x, street + y]));
  }

  function fillPolygon(context, vertices, color, border) {
    drawPath(context, vertices, true);
    context.fillStyle = color;
    context.fill();
    if (border) {
      context.strokeStyle = border;
      context.lineWidth = 0.8;
      context.stroke();
    }
  }

  function drawBlock(context, avenue, street) {
    const park = parks.get(avenue + ',' + street);
    if (park !== undefined) {
      fillPolygon(context, footprint(avenue, street, .07, .07, .86, .86, 0), '#c6e3d7', '#b7d5c8');
      strokes(context, [[project([avenue + .12, street + .19]), project([avenue + .47, street + .54]), project([avenue + .86, street + .77])]], '#e5eee3', 2.6);
      return;
    }

    const seed = Math.abs(avenue * 71 + street * 137);
    const columns = 2 + seed % 2;
    const rows = 2 + Math.floor(seed / 5) % 2;
    for (let col = 0; col < columns; col++) {
      for (let row = 0; row < rows; row++) {
        const variant = seed + col * 17 + row * 23;
        if (variant % 17 === 0) continue;
        const u = .07 + col * .86 / columns;
        const v = .07 + row * .86 / rows;
        const width = (.86 / columns) * (.77 + .04 * (variant % 4));
        const depth = (.86 / rows) * (.78 + .03 * (variant % 5));
        fillPolygon(context, footprint(avenue, street, u, v, width, depth, variant % 3), papers[variant % papers.length], '#ccd9e1');
      }
    }
  }

  function drawPath(context, points, closed = false) {
    const [first, ...rest] = points;
    context.beginPath();
    context.moveTo(...first);
    rest.forEach(point => context.lineTo(...point));
    if (closed) context.closePath();
  }

  function strokes(context, paths, color, width) {
    context.strokeStyle = color;
    context.lineJoin = 'round';
    context.lineCap = 'round';
    context.lineWidth = width;
    paths.forEach(path => {
      drawPath(context, path);
      context.stroke();
    });
  }

  function drawLabel(context, label, x, y, font, color, rotation = 0) {
    context.save();
    context.translate(x, y);
    if (rotation) context.rotate(rotation * Math.PI / 180);
    context.font = font;
    context.textAlign = 'center';
    context.lineJoin = 'round';
    context.lineWidth = 3;
    context.strokeStyle = '#f8fafb';
    context.fillStyle = color;
    context.strokeText(label, 0, 0);
    context.fillText(label, 0, 0);
    context.restore();
  }

  function createDrawing() {
    const map = document.createElement('canvas');
    const quality = 1.5;
    map.width = bounds[0] * quality;
    map.height = bounds[1] * quality;
    const context = map.getContext('2d');
    context.scale(quality, quality);
    context.fillStyle = '#eaf0f3';
    context.fillRect(0, 0, ...bounds);

    const lines = [];
    const wideLines = [];
    for (let col = -12; col <= 12; col++) {
      for (let row = -12; row <= 12; row++) {
        const [x, y] = project([col + .5, row + .5]);
        if (x > -110 && x < bounds[0] + 110 && y > -110 && y < bounds[1] + 110) {
          drawBlock(context, col, row);
        }
      }
      const avenue = [project([col, -14]), project([col, 14])];
      const street = [project([-14, col]), project([14, col])];
      lines.push(avenue, street);
      if (avenueNames.has(col)) wideLines.push(avenue);
      if (streetNames.has(col)) wideLines.push(street);
    }
    strokes(context, lines, '#d6e2e8', 7.5);
    strokes(context, lines, '#fbfcfd', 5.6);
    strokes(context, wideLines, '#fbfcfd', 10.2);
    strokes(context, wideLines, '#c2d1db', 5.4);
    strokes(context, wideLines, '#e6edf1', 2.5);

    parks.forEach((name, id) => {
      if (!name) return;
      const [col, row] = id.split(',').map(Number);
      drawLabel(context, name, ...project([col + .5, row + .47]), '600 9px system-ui, sans-serif', '#4c7c69', 0);
    });
    avenueNames.forEach((name, col) => {
      const offset = col % 2 === 0 ? .55 : -.7;
      for (const row of [-3.35, 1.5, 5.75]) {
        drawLabel(context, name, ...project([col, row + offset]), '500 9px system-ui, sans-serif', '#627885', -54);
      }
    });
    streetNames.forEach((name, row) => {
      const offset = row % 2 === 0 ? .52 : .1;
      for (const col of [-5.4, -.87, 4.85]) {
        drawLabel(context, name, ...project([col + offset, row]), '500 9px system-ui, sans-serif', '#627885', 35);
      }
    });
    districts.forEach(([name, col, row]) => {
      drawLabel(context, name, ...project([col, row]), '600 12px system-ui, sans-serif', '#748999');
    });
    sights.forEach(([name, col, row], index) => {
      const [x, y] = project([col, row]);
      const color = index === 1 || index === 2 || index === 4 ? '#8278a4' : '#70879e';
      context.beginPath();
      context.arc(x, y, 4.8, 0, 2 * Math.PI);
      context.fillStyle = color;
      context.fill();
      context.lineWidth = 1.5;
      context.strokeStyle = '#fff';
      context.stroke();
      drawLabel(context, name, x, y - 9, '500 9px system-ui, sans-serif', color);
    });
    return map;
  }

  let basemap;

  function attach(container) {
    if (!(container instanceof HTMLElement)) throw new TypeError('Map needs an HTML container.');
    if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
    const canvas = document.createElement('canvas');
    canvas.setAttribute('role', 'img');
    Object.assign(canvas.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block', pointerEvents: 'none' });
    const styleBadge = (tag, attributes = {}) => {
      const badge = document.createElement(tag);
      Object.assign(badge.style, {
        position: 'absolute', zIndex: '1', border: '1px solid #d6e0e8', background: '#fff', borderRadius: '8px',
        boxShadow: '0 2px 5px #294b6224', padding: '5px 9px', font: '600 11px system-ui, sans-serif', color: '#324d64',
        pointerEvents: 'none', ...attributes,
      });
      return badge;
    };
    const caption = styleBadge('span', { left: '9px', bottom: '9px' });
    caption.textContent = 'Los Angeles · Illustrative map';
    caption.title = 'Original street and building schematic for this interactive demo.';
    const makeEndpoint = () => {
      const marker = styleBadge('div', { padding: '6px 10px', maxWidth: 'min(180px, 48%)', borderLeft: '3px solid #345ac2' });
      const direction = document.createElement('strong');
      direction.style.display = 'block';
      direction.style.color = '#345ac2';
      direction.style.fontSize = '10px';
      direction.style.letterSpacing = '.06em';
      const location = document.createElement('span');
      location.style.display = 'block';
      marker.append(direction, location);
      marker.hidden = true;
      return { marker, direction, location };
    };
    const start = makeEndpoint();
    const end = makeEndpoint();
    container.prepend(canvas, caption, start.marker, end.marker);

    let route = [];
    let zoom = 0;
    let frame = 0;
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    }

    function placeLabel(endpoint, x, y, width, height, below) {
      const { marker } = endpoint;
      marker.hidden = false;
      const gap = 13;
      const markerWidth = marker.offsetWidth;
      const markerHeight = marker.offsetHeight;
      const right = x + gap;
      const left = x - markerWidth - gap;
      marker.style.left = Math.min(Math.max(right + markerWidth < width - 6 ? right : left, 6), width - markerWidth - 6) + 'px';
      const hasRoomBelow = y + markerHeight + 16 < height - caption.offsetHeight;
      const vertical = below && hasRoomBelow ? y + 7 : y - markerHeight - 7;
      marker.style.top = Math.min(Math.max(vertical, 5), height - markerHeight - 5) + 'px';
    }

    function render() {
      const { clientWidth: width, clientHeight: height } = container;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.ceil(width * ratio);
      canvas.height = Math.ceil(height * ratio);
      const context = canvas.getContext('2d');
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.fillStyle = '#e7eef3';
      context.fillRect(0, 0, width, height);
      let focus = [bounds[0] / 2, bounds[1] / 2];
      let scale = Math.max(width / bounds[0], height / bounds[1]) * 1.06;
      let geometry;
      if (route.length) {
        geometry = routeBetween(...route);
        const xs = geometry.map(([x]) => x);
        const ys = geometry.map(([,y]) => y);
        const left = Math.min(...xs), right = Math.max(...xs);
        const top = Math.min(...ys), bottom = Math.max(...ys);
        focus = [(left + right) / 2, (top + bottom) / 2];
        scale = Math.min(width / (right - left + 160), height / (bottom - top + 150), 1.7);
      }
      scale *= Math.pow(1.23, zoom);
      const center = [width / 2, height / 2];
      context.translate(...center);
      context.scale(scale, scale);
      context.translate(-focus[0], -focus[1]);
      context.drawImage(basemap ||= createDrawing(), 0, 0, ...bounds);
      if (!geometry) {
        [start, end].forEach(({ marker, direction, location }) => {
          marker.hidden = true;
          direction.textContent = '';
          location.textContent = '';
        });
        canvas.setAttribute('aria-label', 'Illustrative map of downtown Los Angeles');
        return;
      }

      const thin = 4.6 / scale;
      strokes(context, [geometry], '#fff', thin + 4 / scale);
      strokes(context, [geometry], '#2548b5', thin);
      [geometry[0],geometry.at(-1)].forEach(([x,y], index) => {
        context.beginPath();
        if (index) context.rect(x - 5.2 / scale, y - 5.2 / scale, 10.4 / scale, 10.4 / scale);
        else context.arc(x, y, 5.6 / scale, 0, Math.PI * 2);
        context.fillStyle = '#1f3fa4';
        context.fill();
        context.strokeStyle = '#fff';
        context.lineWidth = 2 / scale;
        context.stroke();
      });

      [start,end].forEach((endpoint, index) => {
        if (height < 200) {
          endpoint.marker.hidden = true;
          return;
        }
        const name = route[index];
        const [worldX, worldY] = places.get(name);
        const x = (worldX - focus[0]) * scale + center[0];
        const y = (worldY - focus[1]) * scale + center[1];
        endpoint.direction.textContent = index === 0 ? 'From' : 'To';
        endpoint.location.textContent = name;
        placeLabel(endpoint, x, y, width, height, index === 0);
      });
      canvas.setAttribute('aria-label', 'Illustrative route from ' + route[0] + ' to ' + route[1]);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(container);
    schedule();
    return {
      setRoute(from, to) {
        if (!places.has(from) || !places.has(to) || from === to) return false;
        route = [from, to];
        zoom = 0;
        schedule();
        return true;
      },
      clearRoute() {
        route = [];
        zoom = 0;
        schedule();
      },
      zoomBy(delta) {
        zoom = Math.max(-1, Math.min(3, zoom + Math.sign(delta)));
        schedule();
        return zoom;
      },
    };
  }

  window.WaylineMap = Object.freeze({ attach });
})();
