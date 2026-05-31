export const site = {
  name: 'UpvcPro Indonesia',
  tagline: 'Konsultan Pabrikasi Pintu & Jendela UPVC',
  wa: import.meta.env.WA_NUMBER ?? '6281200000000',
  email: import.meta.env.CONTACT_EMAIL ?? 'info@upvcpro.id',
  address: 'Jakarta, Indonesia',
  established: '2015',
  googleRating: '4.9',
  projectCount: '500+',
  warrantyYears: '10',
} as const;

export const waLinks = {
  homepage: `https://wa.me/${site.wa}?text=Halo%2C%20saya%20ingin%20konsultasi%20UPVC%20gratis`,
  kalkulator: `https://wa.me/${site.wa}?text=Halo%2C%20saya%20sudah%20coba%20kalkulator%20estimasi%20dan%20ingin%20mendapat%20penawaran%20resmi%20untuk%20proyek%20UPVC%20saya`,
  simulasi: `https://wa.me/${site.wa}?text=Halo%2C%20saya%20sudah%20coba%20simulasi%20peredaman%20suara%20dan%20ingin%20konsultasi%20solusi%20terbaik%20untuk%20rumah%20saya`,
} as const;
