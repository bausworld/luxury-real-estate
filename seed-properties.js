const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaXNBZG1pbiI6dHJ1ZSwiaWF0IjoxNzcxODgyNzk1LCJleHAiOjE3NzI0ODc1OTV9.jS_wHrkAhjV3_Sqg1oYMv8n_qh8s0uver3Z6UoZPU0M';
const BASE = 'http://localhost:3000';

const properties = [
  // ── ACTIVE ──
  {
    title: 'North Ave NW',
    location: 'Atlanta, GA 30318',
    price: 174990,
    description: 'Wholesale investment opportunity. 3BR/1.5BA single family home, 1,520 Sf livable space, 11,250 Sf lot. 1948 build. ARV $350,000 as a 3/2. Photos: https://keygleeatl.pixieset.com/northavenw/',
    isActive: true, isFeatured: true,
    attributes: { propertyType: 'Single Family', bedrooms: 3, bathrooms: 1.5, area: 1520, yearBuilt: 1948, capRate: '', roi: '', amenities: ['Carport'] }
  },
  {
    title: 'Chimney Stone Ct',
    location: 'Ellenwood, GA 30294',
    price: 134990,
    description: 'Wholesale investment opportunity. 4BR/3BA, 1,680 Sf main + 298 Sf basement, 13,068 Sf lot. 1980 build. ARV $300,000. Photos: https://keygleeatl.pixieset.com/chimneystoneellenwood/',
    isActive: true, isFeatured: true,
    attributes: { propertyType: 'Single Family', bedrooms: 4, bathrooms: 3, area: 1978, yearBuilt: 1980, capRate: '', roi: '', amenities: [] }
  },
  {
    title: 'Key Rd SE',
    location: 'Atlanta, GA 30316',
    price: 79990,
    description: 'Wholesale investment opportunity. 2BR/1BA, 816 Sf livable, 17,424 Sf lot. 1948 build. ARV $220,000. Photos: https://keygleeatl.pixieset.com/keyrdse/',
    isActive: true, isFeatured: true,
    attributes: { propertyType: 'Single Family', bedrooms: 2, bathrooms: 1, area: 816, yearBuilt: 1948, capRate: '', roi: '', amenities: [] }
  },
  {
    title: 'Strathmoor Manor Cir',
    location: 'Lithonia, GA 30058',
    price: 150000,
    description: 'Wholesale investment opportunity. 2BR/2.5BA, 1,455 Sf livable, 3,049 Sf lot. 2002 build. ARV $210,000. Photos: https://keygleeatl.pixieset.com/strathmoormanorcirlithoniaga30058/',
    isActive: true, isFeatured: true,
    attributes: { propertyType: 'Single Family', bedrooms: 2, bathrooms: 2.5, area: 1455, yearBuilt: 2002, capRate: '', roi: '', amenities: [] }
  },
  {
    title: 'Flat Rock Ln — Vacant Lot',
    location: 'Atlanta, GA 30349',
    price: 59990,
    description: 'Vacant lot, 11,848 Sf. New Build Value: $360,000. APN: 13 0129 LL1230. Photos: https://keygleeatl.pixieset.com/flatrockln/',
    isActive: true, isFeatured: false,
    attributes: { propertyType: 'Land', bedrooms: 0, bathrooms: 0, area: 11848, yearBuilt: 0, capRate: '', roi: '', amenities: [] }
  },
  {
    title: 'Stevens Pl — Vacant Lot',
    location: 'McDonough, GA 30252',
    price: 19990,
    description: 'Vacant lot, 10,500 Sf. New Build Value: $320,000. APN: 109A01243000. Photos: https://keygleeatl.pixieset.com/stevenspl/',
    isActive: true, isFeatured: false,
    attributes: { propertyType: 'Land', bedrooms: 0, bathrooms: 0, area: 10500, yearBuilt: 0, capRate: '', roi: '', amenities: [] }
  },
  {
    title: 'Old Bill Cook Road — 11 Acres',
    location: 'College Park, GA 30349',
    price: 139990,
    description: '11 Acres, Zoning: AG1. APN: 13 0098 LL0650. Premium development opportunity. Photos: https://keygleeatl.pixieset.com/oldbillcookroadcollegeparkga30349/',
    isActive: true, isFeatured: true,
    attributes: { propertyType: 'Land', bedrooms: 0, bathrooms: 0, area: 479160, yearBuilt: 0, capRate: '', roi: '', amenities: ['Agricultural Zoning'] }
  },
  // ── PENDING ──
  {
    title: 'Rollingwood Ln',
    location: 'Atlanta, GA 30316',
    price: 169990,
    description: 'PENDING. 3BR/2BA, 1,242 Sf main + 621 Sf basement, 12,632 Sf lot. 1955 build. ARV $350,000 as a 3/3. Videos: https://drive.google.com/drive/folders/18EekRp2fNUPM1L_xdIq_MvVs1VL5ZXBf',
    isActive: false, isFeatured: false,
    attributes: { propertyType: 'Single Family', bedrooms: 3, bathrooms: 2, area: 1863, yearBuilt: 1955, capRate: '', roi: '', amenities: [] }
  },
  {
    title: 'Heritage Way',
    location: 'Auburn, GA 30011',
    price: 209990,
    description: 'PENDING. 3BR/2BA, attached 2-car garage. 1,220 Sf livable, 25,655 Sf lot. 1987 build. ARV $305,000. Photos: https://keygleeatl.pixieset.com/heritageway/',
    isActive: false, isFeatured: false,
    attributes: { propertyType: 'Single Family', bedrooms: 3, bathrooms: 2, area: 1220, yearBuilt: 1987, capRate: '', roi: '', amenities: ['2-Car Garage'] }
  },
];

async function addProperty(p) {
  const fd = new FormData();
  fd.append('data', JSON.stringify(p));
  const res = await fetch(`${BASE}/api/properties`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: fd,
  });
  const json = await res.json();
  if (res.ok) {
    console.log(`✅ Added: ${p.title} — ${p.location}`);
  } else {
    console.error(`❌ Failed: ${p.title}`, json);
  }
}

(async () => {
  console.log(`Adding ${properties.length} properties...\n`);
  for (const p of properties) {
    await addProperty(p);
  }
  console.log('\nDone!');
})();
