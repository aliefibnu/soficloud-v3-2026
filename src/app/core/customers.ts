/*
 * Customer logos (public/images/customers, copied from src/app/images/customers).
 * Names are read from the logos and used as alt text; where a logo shows only
 * initials, the initials are used.
 */

export interface CustomerLogo {
  file: string;
  name: string;
}

const NAMES: [string, string][] = [
  ['1.png', 'PT Katsuyama Finetech Indonesia'],
  ['2.jpg', 'Rajawali Sakti Utama'],
  ['3.png', 'Madeira'],
  ['4.png', 'PT Sanipak Indonesia'],
  ['5.png', 'Fanindo'],
  ['6.png', 'ASL Marine'],
  ['7.jpg', 'Cemara Intan Shipyard'],
  ['8.png', 'PT Bukit Alam Persada'],
  ['9.png', 'BTG'],
  ['10.png', 'VMC'],
  ['11.jpg', 'Sindomas Precast'],
  ['12.jpg', 'PT Yoshikawa Electronics'],
  ['13.png', 'S'],
  ['14.png', 'Sekolah Mondial'],
  ['15.jpg', 'Kopegtel Batam'],
  ['16.png', 'Suntech Plastics Industries Batam'],
  ['17.png', 'Amber Karya'],
  ['18.png', 'ASI'],
  ['19.jpg', 'Vinnex Coatindo'],
  ['20.png', 'Venturindo Jaya Batam'],
  ['21.png', 'SJL'],
  ['22.jpg', 'Nitto'],
  ['23.jpeg', 'Takamori'],
  ['24.png', 'World Wide Equipment'],
  ['25.png', 'Bahtera Bahari Shipyard'],
  ['26.png', 'EX'],
  ['27.jpeg', 'PT Buana Aneka Jaya'],
  ['28.jpg', 'KEP'],
  ['29.jpg', 'PT Perkasa Inovasi Logistik'],
  ['30.jpg', 'PT WIC (Wahana Idea Cipta)'],
  ['31.png', 'Primo Microphones'],
  ['32.png', 'Insultec'],
  ['33.jpg', 'D Logistics'],
  ['34.png', 'Sumitomo'],
  ['35.jpg', 'Lubrikan Jasa Tama'],
  ['36.png', 'ATL'],
  ['37.jpeg', 'Rumah Kita Batam'],
  ['38.jpeg', 'Kopkar'],
  ['39.jpeg', 'Batam Niaga'],
  ['40.jpeg', 'PT LKD Multi Industri'],
  ['41.jpg', 'Awak Samudera'],
  ['42.jpeg', 'Soonle Metalindo Perkasa'],
  ['43.png', 'BSI'],
  ['44.jpeg', 'Castroindo Perkasa'],
  ['45.png', 'GMS'],
  ['46.png', 'ISK'],
  ['47.jpeg', 'Primetech'],
  ['48.jpeg', 'Sindo Megah Lestari'],
  ['49.jpeg', 'Lytech'],
  ['50.jpeg', 'Kubota'],
  ['51.jpeg', 'Hok Seng'],
  ['52.png', 'GM Ship Building & Ship Repair'],
  ['53.jpeg', 'Kapital Putera Raya'],
  ['54.jpeg', 'AMS'],
];

export const CUSTOMERS: CustomerLogo[] = NAMES.map(([file, name]) => ({
  file: `images/customers/${file}`,
  name,
}));
