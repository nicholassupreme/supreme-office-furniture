// Clients shown on the homepage logo wall.
// `src` is a file in /public/clients or a remote logo URL (Wikipedia / the company's own site).
// `onDark`: the only available logo is white-on-transparent, so it is shown as a dark silhouette.
export type Client = { name: string; logo: { src: string; w: number; h: number; onDark?: boolean } };

export const clients: Client[] = [
  {
    "name": "RHB Bank",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/rhb.svg",
      "w": 144,
      "h": 52
    }
  },
  {
    "name": "Bank Negara Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/bank-negara.png",
      "w": 88,
      "h": 108
    }
  },
  {
    "name": "EcoWorld",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/ecoworld.png",
      "w": 588,
      "h": 154
    }
  },
  {
    "name": "Universiti Malaya",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/universiti-malaya.png",
      "w": 157,
      "h": 46
    }
  },
  {
    "name": "Concentrix",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/concentrix.png",
      "w": 294,
      "h": 51
    }
  },
  {
    "name": "Universiti Tunku Abdul Rahman (UTAR)",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/universiti_tunku_abdul_rahman_logo.jpg",
      "w": 338,
      "h": 170
    }
  },
  {
    "name": "Top Glove Corporation",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/top-glove.png",
      "w": 106,
      "h": 115
    }
  },
  {
    "name": "Sime Darby",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/sime-darby.png",
      "w": 101,
      "h": 98
    }
  },
  {
    "name": "Samsung",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/samsung.png",
      "w": 384,
      "h": 64
    }
  },
  {
    "name": "Parker Hannifin",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/parker.png",
      "w": 478,
      "h": 185
    }
  },
  {
    "name": "Northport (M) Berhad",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/northport.png",
      "w": 93,
      "h": 108
    }
  },
  {
    "name": "MMC Gamuda KVMRT (T)",
    "logo": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9b/MMC-Gamuda_Logo.svg",
      "w": 1702,
      "h": 250
    }
  },
  {
    "name": "Kumpulan Wang Simpanan Pekerja (KWSP)",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/kwsp.png",
      "w": 118,
      "h": 115
    }
  },
  {
    "name": "Sime Industrial",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/sime-industrial.png",
      "w": 573,
      "h": 240
    }
  },
  {
    "name": "Alam Flora",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/alamflora.png",
      "w": 302,
      "h": 98
    }
  },
  {
    "name": "SME Bank",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/sme-bank.png",
      "w": 600,
      "h": 218
    }
  },
  {
    "name": "FELDA / FGV",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/felda.png",
      "w": 104,
      "h": 104
    }
  },
  {
    "name": "EcoWorld Foundation",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/ecoworld-foundation.png",
      "w": 488,
      "h": 160
    }
  },
  {
    "name": "Nord-Lock Group",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/nord-lock.png",
      "w": 600,
      "h": 149
    }
  },
  {
    "name": "Tenaga Nasional Berhad",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/tnb.png",
      "w": 156,
      "h": 66
    }
  },
  {
    "name": "Hong Leong Yamaha Motor",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/hly-motor.png",
      "w": 560,
      "h": 92
    }
  },
  {
    "name": "Malaysia Airlines",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/malaysia-airlines.png",
      "w": 146,
      "h": 33
    }
  },
  {
    "name": "MISC Berhad",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/misc.png",
      "w": 143,
      "h": 53
    }
  },
  {
    "name": "Taylor's University",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/taylors.png",
      "w": 537,
      "h": 200
    }
  },
  {
    "name": "DRB-HICOM",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/drb-hicom.png",
      "w": 159,
      "h": 39
    }
  },
  {
    "name": "UEM Land",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/uem-land.png",
      "w": 158,
      "h": 87
    }
  },
  {
    "name": "UEM Sunrise",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/uem-sunrise.png",
      "w": 157,
      "h": 86
    }
  },
  {
    "name": "Sunway University",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/sunway-university.png",
      "w": 595,
      "h": 240
    }
  },
  {
    "name": "Shell Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/shell_logo.svg",
      "w": 150,
      "h": 139
    }
  },
  {
    "name": "Bank Pembangunan Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/bpmb.png",
      "w": 153,
      "h": 57
    }
  },
  {
    "name": "Agrobank",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/agrobank.png",
      "w": 155,
      "h": 55
    }
  },
  {
    "name": "Sunway Group",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/sunway.png",
      "w": 600,
      "h": 94
    }
  },
  {
    "name": "The New Straits Times Press",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/nst.png",
      "w": 159,
      "h": 42
    }
  },
  {
    "name": "Econsave Cash & Carry",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/econsave.png",
      "w": 600,
      "h": 125
    }
  },
  {
    "name": "TGV Cinemas",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/tgv.png",
      "w": 157,
      "h": 61
    }
  },
  {
    "name": "HeiTech Padu",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/heitech.png",
      "w": 97,
      "h": 115
    }
  },
  {
    "name": "TH Plantations",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/th-plantations.png",
      "w": 144,
      "h": 87
    }
  },
  {
    "name": "Mycron Steel",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/mycron-logo-1.png",
      "w": 850,
      "h": 234
    }
  },
  {
    "name": "Universiti Putra Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/upm.png",
      "w": 159,
      "h": 75
    }
  },
  {
    "name": "Multimedia University",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/mmu.png",
      "w": 158,
      "h": 42
    }
  },
  {
    "name": "SIRIM Berhad",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/sirim.png",
      "w": 86,
      "h": 106
    }
  },
  {
    "name": "Harvey Norman",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/harvey-norman-brand.svg",
      "w": 440,
      "h": 74
    }
  },
  {
    "name": "SYABAS",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/syabas.png",
      "w": 100,
      "h": 117
    }
  },
  {
    "name": "Tourism Selangor",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/tourism-selangor.png",
      "w": 136,
      "h": 38
    }
  },
  {
    "name": "Kementerian Kewangan Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/mof.png",
      "w": 159,
      "h": 88
    }
  },
  {
    "name": "SP Setia Berhad",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/spsetialogo.png",
      "w": 584,
      "h": 203
    }
  },
  {
    "name": "Perbadanan Putrajaya",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/putrajaya.png",
      "w": 92,
      "h": 118
    }
  },
  {
    "name": "Jabatan Perdana Menteri",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/jpm.png",
      "w": 124,
      "h": 92
    }
  },
  {
    "name": "Jabatan Perkhidmatan Awam",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/jpa.png",
      "w": 96,
      "h": 115
    }
  },
  {
    "name": "POSCO Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/posco_logo.svg",
      "w": 1024,
      "h": 277
    }
  },
  {
    "name": "Jabatan Akauntan Negara",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/anm.png",
      "w": 118,
      "h": 110
    }
  },
  {
    "name": "Jabatan Kerja Raya",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/jkr.png",
      "w": 154,
      "h": 113
    }
  },
  {
    "name": "Jabatan Kastam Diraja Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/kastam.png",
      "w": 143,
      "h": 116
    }
  },
  {
    "name": "NTT MSC",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/ntt_data_2025.svg",
      "w": 160,
      "h": 33
    }
  },
  {
    "name": "Jabatan Imigresen",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/imigresen.png",
      "w": 102,
      "h": 111
    }
  },
  {
    "name": "Jabatan Pendaftaran Negara",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/jpn.png",
      "w": 125,
      "h": 116
    }
  },
  {
    "name": "Jabatan Pengangkutan Jalan",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/jpj.png",
      "w": 111,
      "h": 112
    }
  },
  {
    "name": "Berjaya Roasters (Kenny Rogers Roasters)",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/logo_for_kenny_rogers_roasters.jpg",
      "w": 230,
      "h": 121
    }
  },
  {
    "name": "Polis Diraja Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/pdrm.png",
      "w": 105,
      "h": 114
    }
  },
  {
    "name": "Jabatan Bomba dan Penyelamat",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/bomba.png",
      "w": 91,
      "h": 113
    }
  },
  {
    "name": "Jabatan Ketenteraan Awam",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/atm.png",
      "w": 109,
      "h": 113
    }
  },
  {
    "name": "Ahmad Zaki Resources (AZRB)",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/azrb.jpg",
      "w": 3509,
      "h": 1287
    }
  },
  {
    "name": "Suruhanjaya Pilihan Raya",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/spr.png",
      "w": 96,
      "h": 115
    }
  },
  {
    "name": "Radio Televisyen Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/rtm.png",
      "w": 159,
      "h": 65
    }
  },
  {
    "name": "Jabatan Peguam Negara",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/peguam-negara.png",
      "w": 70,
      "h": 115
    }
  },
  {
    "name": "Delloyd Industries",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/delloyd.png",
      "w": 600,
      "h": 170
    }
  },
  {
    "name": "Jabatan Perangkaan Malaysia (DOSM)",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/dosm.png",
      "w": 438,
      "h": 116
    }
  },
  {
    "name": "Jabatan Meteorologi Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/metmalaysia.png",
      "w": 153,
      "h": 73
    }
  },
  {
    "name": "Jabatan Alam Sekitar",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/jas.png",
      "w": 107,
      "h": 117
    }
  },
  {
    "name": "Tanjong",
    "logo": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Tanjong_Logo.svg",
      "w": 284,
      "h": 87
    }
  },
  {
    "name": "Jabatan Pengairan dan Saliran",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/jps.png",
      "w": 155,
      "h": 82
    }
  },
  {
    "name": "Jabatan Kimia Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/kimia.png",
      "w": 144,
      "h": 78
    }
  },
  {
    "name": "Jabatan Ukur dan Pemetaan",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/jupem.png",
      "w": 122,
      "h": 114
    }
  },
  {
    "name": "Jabatan Perancangan Bandar dan Desa",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/planmalaysia.png",
      "w": 118,
      "h": 118
    }
  },
  {
    "name": "Jabatan Tenaga Manusia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/jtm.png",
      "w": 142,
      "h": 101
    }
  },
  {
    "name": "Jabatan Pembangunan Wanita",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/jpw.png",
      "w": 136,
      "h": 124
    }
  },
  {
    "name": "Pokka Ace",
    "logo": {
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Pokka_logo.png",
      "w": 300,
      "h": 87
    }
  },
  {
    "name": "Jabatan Latihan Khidmat Negara",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/khidmat-negara.png",
      "w": 83,
      "h": 113
    }
  },
  {
    "name": "Jabatan Perikanan Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/perikanan.png",
      "w": 160,
      "h": 71
    }
  },
  {
    "name": "FAMA",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/fama.png",
      "w": 68,
      "h": 102
    }
  },
  {
    "name": "Lembaga Pertubuhan Peladang",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/peladang.png",
      "w": 139,
      "h": 120
    }
  },
  {
    "name": "Institut Kraf Negara",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/kraftangan.png",
      "w": 66,
      "h": 97
    }
  },
  {
    "name": "Dewan Bahasa dan Pustaka",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/dbp.png",
      "w": 159,
      "h": 82
    }
  },
  {
    "name": "Perpustakaan Negara Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/pnm.png",
      "w": 112,
      "h": 117
    }
  },
  {
    "name": "Yayasan Kebajikan Negara",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/ykn.png",
      "w": 112,
      "h": 113
    }
  },
  {
    "name": "Dewan Bandaraya Kuala Lumpur",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/dbkl.png",
      "w": 93,
      "h": 115
    }
  },
  {
    "name": "Malaysia Bible Seminary",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/mbs.logo_.web2_.png",
      "w": 265,
      "h": 201
    }
  },
  {
    "name": "Majlis Bandaraya Petaling Jaya",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/mbpj.png",
      "w": 102,
      "h": 115
    }
  },
  {
    "name": "Majlis Perbandaran Klang",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/mp-klang.png",
      "w": 102,
      "h": 110
    }
  },
  {
    "name": "Majlis Agama Islam Selangor",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/mais.png",
      "w": 75,
      "h": 116
    }
  },
  {
    "name": "Methodist Church in Malaysia",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/methodist_malaysia.png",
      "w": 98,
      "h": 95
    }
  },
  {
    "name": "Jabatan Mufti Negeri Selangor",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/mufti-selangor.png",
      "w": 99,
      "h": 106
    }
  },
  {
    "name": "Mahkamah Rendah Syariah",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/mahkamah-syariah.png",
      "w": 129,
      "h": 103
    }
  },
  {
    "name": "Pejabat Pendidikan Daerah Klang",
    "logo": {
      "src": "https://supreme-media.nicholas-495.workers.dev/site/clients/ppd-klang.png",
      "w": 114,
      "h": 116
    }
  }
];
