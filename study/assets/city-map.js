(() => {
  'use strict';

  const bounds = [1500, 960];
  const papers = ['#e1e8ee', '#e8edf0', '#e5eaf1', '#dfe7ed', '#e9edf2', '#e4eaf0'];
  const places = new Map([
    ['Parque de la Liberación', [1027, 813]],
    ['Guadalajara Cathedral', [624, 231]],
    ['Expo Guadalajara', [322, 704]],
    ['Parque Agua Azul', [834, 531]],
  ]);
  const districts = [
    { poly: [[0,0],[395,0],[445,167],[287,344],[0,286]], grid: [187,149,-.39], seed: 3 },
    { poly: [[395,0],[826,0],[860,214],[742,333],[445,167]], grid: [623,135,.03], seed: 8 },
    { poly: [[826,0],[1219,0],[1162,225],[998,364],[860,214]], grid: [1002,164,.41], seed: 12 },
    { poly: [[1219,0],[1500,0],[1500,360],[1325,417],[1162,225]], grid: [1310,174,.18], seed: 16 },
    { poly: [[0,286],[287,344],[422,470],[329,690],[0,672]], grid: [217,470,.23], seed: 22 },
    { poly: [[287,344],[445,167],[742,333],[751,505],[589,673],[422,470]], grid: [535,424,-.31], seed: 27 },
    { poly: [[742,333],[860,214],[998,364],[1068,506],[919,687],[751,505]], grid: [893,469,.43], seed: 31 },
    { poly: [[998,364],[1162,225],[1325,417],[1500,360],[1500,645],[1221,691],[1068,506]], grid: [1265,477,-.29], seed: 39 },
    { poly: [[0,672],[329,690],[492,802],[405,960],[0,960]], grid: [214,806,-.58], seed: 42 },
    { poly: [[329,690],[422,470],[589,673],[751,505],[919,687],[739,960],[405,960],[492,802]], grid: [581,746,.55], seed: 48 },
    { poly: [[919,687],[1068,506],[1221,691],[1377,960],[739,960]], grid: [1052,764,.20], seed: 54 },
    { poly: [[1221,691],[1500,645],[1500,960],[1377,960]], grid: [1381,787,-.33], seed: 59 },
  ];
  const arterials = [
    [[-30,261],[184,318],[287,344],[422,470],[589,673],[739,960]],
    [[362,-30],[445,167],[574,231],[742,333],[751,505],[919,687],[1030,820],[1121,995]],
    [[816,-30],[860,214],[998,364],[1068,506],[1221,691],[1395,987]],
    [[1261,-30],[1162,225],[998,364],[834,531],[751,505],[570,571],[422,470],[226,504],[-30,449]],
    [[-30,671],[181,680],[329,690],[492,802],[715,783],[919,687],[1068,647],[1221,691],[1508,641]],
    [[-30,123],[279,131],[445,167],[652,152],[860,214],[1058,193],[1162,225],[1325,417],[1518,356]],
    [[-40,899],[238,856],[329,690],[422,470],[445,167],[560,-20]],
    [[1098,-30],[1066,119],[1031,219],[1100,353],[1068,506],[1068,647],[1030,820],[972,986]],
  ];
  const crossRoutes = [
    [[2,393],[148,393],[287,344],[446,319],[574,231],[624,231],[747,216],[860,214]],
    [[234,970],[284,789],[322,704],[329,690],[360,602],[422,470]],
    [[357,275],[492,285],[544,306],[684,288],[742,333],[909,319],[998,364],[1174,351],[1325,417],[1531,462]],
    [[487,956],[523,829],[589,673],[665,625],[751,505],[743,422],[742,333],[796,28]],
    [[1514,533],[1380,559],[1223,603],[1068,647],[972,573],[834,531],[732,571],[589,673],[478,672]],
    [[104,957],[329,889],[522,905],[715,898],[862,850],[1027,813],[1030,820],[1260,821],[1501,858]],
  ];
  const parks = [
    [[[137,243],[200,223],[254,251],[248,299],[194,295],[173,276]],'Parque Alcalde',195,262],
    [[[387,337],[422,320],[450,347],[434,414],[403,394]],'Jardín del Refugio',415,371],
    [[[591,218],[656,200],[674,249],[620,272],[589,251]],'',0,0],
    [[[795,512],[841,493],[890,518],[909,564],[869,588],[823,575],[796,559]],'Parque Agua Azul',851,548],
    [[[982,779],[1027,755],[1071,784],[1076,850],[1024,884],[985,854]],'Parque de la Liberación',1030,839],
    [[[262,708],[316,690],[352,737],[326,780],[267,773]],'Expo Guadalajara',304,744],
    [[[60,724],[114,714],[151,751],[143,810],[80,815],[51,773]],'Parque Metropolitano',105,768],
    [[[1111,166],[1199,130],[1222,164],[1193,216],[1140,218]],'Parque Morelos',1169,178],
    [[[1201,565],[1258,532],[1317,557],[1301,603],[1241,625]],'Parque San Jacinto',1260,578],
    [[[1295,756],[1388,720],[1439,753],[1422,808],[1351,825]],'Parque González Gallo',1364,782],
  ];
  const neighborhoods = [
    ['SANTA TERE',302,92], ['ZONA CENTRO',674,89], ['LA PERLA',961,107], ['LA PENAL',1331,103],
    ['AMERICANA',532,393], ['MEXICALTZINGO',668,397], ['SAN JUAN DE DIOS',1000,278],
    ['MODERNA',569,519], ['JARDINES DEL BOSQUE',193,584], ['ANALCO',991,448], ['OLÍMPICA',1208,429],
    ['CHAPALITA',160,699], ['DEL FRESNO',599,722], ['8 DE JULIO',815,739], ['EL ROSARIO',1301,682],
    ['COLÓN INDUSTRIAL',634,872], ['FERROCARRIL',1210,895],
  ];
  const streetLabels = [
    ['Av. Juárez',499,159,12], ['Av. Hidalgo',679,144,14], ['Av. Javier Mina',1253,315,46],
    ['Av. Chapultepec',420,396,-70], ['Av. Niños Héroes',473,507,43],
    ['Calz. Independencia',901,278,48], ['Av. 16 de Septiembre',740,450,87],
    ['Av. Washington',652,552,-19], ['Av. Mariano Otero',273,787,-55],
    ['Lázaro Cárdenas',532,794,-3], ['Av. Revolución',1124,398,-54],
    ['Av. 8 de Julio',967,735,40], ['Calz. del Ejército',1388,386,-12],
    ['Av. Cruz del Sur',251,884,-22], ['Av. González Gallo',1316,676,-9],
  ];
  const pointsOfInterest = [
    ['Catedral',624,231,'●','#735bae'], ['Mercado Libertad',921,293,'•','#5375aa'],
    ['Glorieta de los Niños Héroes',444,468,'•','#6a7c8e'], ['Templo Expiatorio',548,286,'●','#735bae'],
    ['Estadio UTEG',956,518,'•','#5375aa'], ['Estación Washington',720,561,'•','#5375aa'],
    ['Hospital Civil',773,165,'+','#a05a6a'], ['Museo Cabañas',1053,235,'●','#735bae'],
    ['Centro Magno',355,296,'•','#5375aa'], ['Parque Revolución',650,301,'•','#42836b'],
    ['Plaza del Sol',221,764,'•','#5375aa'], ['La Aurora',955,629,'•','#5375aa'],
  ];

  function drawPath(context, points, closed = false) {
    const [first, ...rest] = points;
    context.beginPath();
    context.moveTo(...first);
    rest.forEach(point => context.lineTo(...point));
    if (closed) context.closePath();
  }

  function seeded(seed) {
    return () => {
      seed = (1664525 * seed + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function spacing(random, min, max) {
    const offsets = [-650];
    while (offsets.at(-1) < 650) offsets.push(offsets.at(-1) + min + random() * (max - min));
    return offsets;
  }

  function drawDistrict(context, district) {
    const random = seeded(district.seed);
    const columns = spacing(random, 12, 31);
    const rows = spacing(random, 10, 25);
    context.save();
    drawPath(context, district.poly, true);
    context.clip();
    context.translate(district.grid[0], district.grid[1]);
    context.rotate(district.grid[2]);
    for (let column = 1; column < columns.length; column++) {
      const left = columns[column - 1];
      for (let row = 1; row < rows.length; row++) {
        const top = rows[row - 1];
        const width = columns[column] - left;
        const height = rows[row] - top;
        context.fillStyle = papers[Math.floor(random() * papers.length)];
        context.fillRect(left + 1.3, top + 1.3, width - 2.6, height - 2.6);
        if (width > 21 && height > 15 && random() > .63) {
          context.fillStyle = '#f2f5f7';
          context.fillRect(left + 4, top + 4, width * .32, height * .42);
        }
      }
    }
    context.lineWidth = 3.1;
    context.strokeStyle = '#fbfcfd';
    columns.filter((_, i) => i % 6 === 3).forEach(x => {
      drawPath(context, [[x,-650],[x,650]]);
      context.stroke();
    });
    rows.filter((_, i) => i % 6 === 2).forEach(y => {
      drawPath(context, [[-650,y],[650,y]]);
      context.stroke();
    });
    context.restore();
  }

  function drawPark(context, park) {
    const [polygon, name, x, y] = park;
    context.save();
    drawPath(context, polygon, true);
    context.fillStyle = '#c4e4d7';
    context.fill();
    context.clip();
    context.strokeStyle = '#e2f2ea';
    context.lineWidth = 1.6;
    for (let offset = -60; offset <= 60; offset += 20) {
      drawPath(context, [[x - 80, y - 50 + offset],[x + 70, y + 45 + offset]]);
      context.stroke();
    }
    context.restore();
    if (!name) return;
    context.textAlign = 'center';
    context.font = '600 11px system-ui, sans-serif';
    context.fillStyle = '#346c61';
    context.fillText(name, x, y);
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
    const basemap = document.createElement('canvas');
    [basemap.width, basemap.height] = bounds;
    const context = basemap.getContext('2d');
    context.fillStyle = '#f9fbfc';
    context.fillRect(0, 0, ...bounds);
    districts.forEach(district => drawDistrict(context, district));
    parks.forEach(park => drawPark(context, park));
    strokes(context, crossRoutes, '#fcfdfe', 5.6);
    strokes(context, arterials, '#fafcfd', 10);
    strokes(context, arterials, '#adc2cd', 5.3);
    strokes(context, arterials, '#dae8ec', 2);
    const canal = [[-15,265],[113,282],[271,321],[408,386],[567,468],[731,517],[804,560],[925,626],[1022,710],[1114,790],[1274,875],[1495,952]];
    strokes(context, [canal], '#e4f3f7', 5.8);
    strokes(context, [canal], '#93cedd', 2.7);
    const railway = [[0,849],[258,807],[446,736],[589,624],[739,580],[879,622],[1091,767],[1399,909],[1500,917]];
    context.setLineDash([3,4]);
    strokes(context, [railway], '#8199ab', 1.5);
    context.setLineDash([]);
    neighborhoods.forEach(([label,x,y]) => drawLabel(context, label, x, y, '600 13px system-ui, sans-serif', '#738e9f'));
    streetLabels.forEach(([label,x,y,rotation]) => drawLabel(context, label, x, y, '500 10px system-ui, sans-serif', '#4f6576', rotation));
    pointsOfInterest.forEach(([label,x,y,marker,color]) => {
      context.beginPath();
      context.arc(x, y, 6.8, 0, 2 * Math.PI);
      context.fillStyle = color;
      context.fill();
      context.lineWidth = 1.7;
      context.strokeStyle = '#fff';
      context.stroke();
      context.fillStyle = '#fff';
      context.font = '700 9px system-ui, sans-serif';
      context.textAlign = 'center';
      context.fillText(marker,x,y + 3);
      drawLabel(context, label,x,y - 10,'500 9px system-ui, sans-serif',color);
    });
    return basemap;
  }

  function routeBetween(from, to) {
    const pathsToWashington = new Map([
      ['Parque de la Liberación', [[1027,813],[1032,808],[1068,647],[1068,506],[834,531]]],
      ['Guadalajara Cathedral', [[624,231],[574,231],[543,259],[544,306],[684,288],[742,333],[751,505],[834,531]]],
      ['Expo Guadalajara', [[322,704],[329,690],[360,602],[422,470],[570,571],[751,505],[834,531]]],
      ['Parque Agua Azul', [[834,531]]],
    ]);
    return pathsToWashington.get(from).concat(pathsToWashington.get(to).slice(0, -1).reverse());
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
    caption.textContent = 'Guadalajara · Illustrative map';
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
      context.drawImage(basemap ||= createDrawing(), 0, 0);
      if (!geometry) {
        [start, end].forEach(({ marker, direction, location }) => {
          marker.hidden = true;
          direction.textContent = '';
          location.textContent = '';
        });
        canvas.setAttribute('aria-label', 'Illustrative map of Guadalajara');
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
