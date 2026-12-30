export const COLLEGE_IMAGES: Record<string, string> = {
  "col-iit-guwahati": "/images/hero-campus-1.jpg",
  "col-gauhati-univ": "/images/hero-campus-4.jpg",
  "col-tezpur-univ": "/images/hero-campus-3.jpg",
  "col-nit-silchar": "/images/hero-campus-2.jpg",
  "col-aec": "/images/hero-campus-3.jpg",
  "col-cotton-univ": "/images/hero-campus-4.jpg",
  "col-jorhat-ec": "/images/hero-campus-1.jpg",
  "col-royal-global": "/images/hero-campus-2.jpg",
  "col-nehu-shillong": "/images/hero-campus-1.jpg",
  "col-kaziranga-univ": "/images/hero-campus-3.jpg",
};

const FALLBACK_POOL = [
  "/images/hero-campus-1.jpg",
  "/images/hero-campus-2.jpg",
  "/images/hero-campus-3.jpg",
  "/images/hero-campus-4.jpg",
];

export function getCollegeImage(collegeId: string, index = 0): string {
  return COLLEGE_IMAGES[collegeId] ?? FALLBACK_POOL[index % FALLBACK_POOL.length];
}
