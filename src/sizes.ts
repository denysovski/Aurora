/* A photo that fills a tall box is drawn wider than the box, and `sizes` has to say how wide, otherwise the browser
   downloads a file that is too small and the photo looks soft. Phones with very dense screens get two pixels per point:
   more cannot be seen and only costs data. */
export const widths = [480, 800, 1200, 1800, 2560];
export const Q = 60;
const phone = (px: string, soft: string) => `(max-width: 600px) and (min-resolution: 2.5dppx) ${soft}, (max-width: 600px) ${px}`;
export const sizes = {
  hero: `${phone('1000px', '620px')}, (min-width: 2560px) 2472px, max(1000px, 100vw)`,
  card: `${phone('clamp(676px, 228vw, 996px)', '152vw')}, (max-width: 900px) 1102px, (min-width: 2561px) 2076px, max(818px, 81vw)`,
  slide: `${phone('92vw', '64vw')}, (max-width: 900px) 760px, (min-width: 2561px) 1622px, 64vw`,
  season: `${phone('110vw', '75vw')}, (max-width: 900px) 110vw, (min-width: 2561px) 1720px, 67vw`,
  pair: `${phone('128vw', '86vw')}, (max-width: 900px) 128vw, (min-width: 2561px) 1990px, max(604px, 79vw)`,
  tile: `${phone('165vw', '110vw')}, (max-width: 900px) 165vw, (min-width: 2561px) 1950px, 78vw`,
  detail: `${phone('115vw', '78vw')}, (max-width: 900px) 115vw, (min-width: 2561px) 1500px, 58vw`,
};
