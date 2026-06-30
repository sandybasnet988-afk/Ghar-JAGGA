import { useEffect, useMemo, useState } from 'react'
import { 
  Heart, Bookmark, MapPin, BedDouble, Bath, Ruler, Trees,
  Search, Menu, X, Home, ShieldCheck,
  ArrowRightLeft, Eye, Phone, MessageCircle, Share2, Star,
  TrendingUp, CheckCircle2,
  ChevronDown, ChevronRight, SlidersHorizontal, LogOut,
  Plus, Edit3, Trash2,
  Compass, Wallet, Calculator, Sparkles
} from 'lucide-react'

/* ---------- Types ---------- */
type PropertyType = 'ghar' | 'jagga' | 'flat' | 'commercial'
type ListingStatus = 'for_sale' | 'for_rent'
type ApprovalState = 'approved' | 'pending' | 'rejected'

type Property = {
  id: string
  title: string
  titleNp: string
  type: PropertyType
  listing: ListingStatus
  priceNpr: number
  pricePerUnit?: string
  area: number
  areaUnit: 'dhur' | 'kattha' | 'aana' | 'sqft'
  bedrooms?: number
  bathrooms?: number
  floors?: number
  facing?: string
  location: string
  ward: string
  tol: string
  roadAccess: string
  images: string[]
  features: string[]
  description: string
  descriptionNp: string
  agent: { name: string; phone: string; avatar: string; verified: boolean }
  verified: boolean
  featured: boolean
  likes: number
  views: number
  createdAt: string
  approval: ApprovalState
  lat: number
  lng: number
  yearBuilt?: number
  parking?: number
}

type AuthUser = {
  id: string
  name: string
  email: string
  role: 'user' | 'admin' | 'agent'
  avatar: string
  phone?: string
}

type Inquiry = {
  id: string
  propertyId: string
  name: string
  phone: string
  message: string
  date: string
  status: 'new' | 'contacted' | 'closed'
}

/* ---------- Seed Data ---------- */
const seedProperties: Property[] = [
  {
    id: 'gj-1001',
    title: 'Modern 2.5 Storey Villa - Mukti Chowk',
    titleNp: 'मुक्ति चोक आधुनिक घर',
    type: 'ghar',
    listing: 'for_sale',
    priceNpr: 28500000,
    pricePerUnit: '2.85 Cr',
    area: 10,
    areaUnit: 'dhur',
    bedrooms: 5,
    bathrooms: 4,
    floors: 2.5,
    facing: 'East',
    location: 'Mukti Chowk, Birtamode',
    ward: 'Ward 4',
    tol: 'Shanischare Road',
    roadAccess: '20ft pitched',
    images: [
      'https://images.pexels.com/photos/8134821/pexels-photo-8134821.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
      'https://images.pexels.com/photos/8082227/pexels-photo-8082227.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
      'https://images.pexels.com/photos/7511695/pexels-photo-7511695.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
    ],
    features: ['Modular Kitchen','Parking 2 cars','Solar Backup','Garden','Vastu Compliant','RCC Slab'],
    description: 'Premium newly built villa 150m from East-West highway. Earthquake-resistant RCC, imported fittings, excellent rental potential. Close to B&C Hospital & Birtamode Bazar.',
    descriptionNp: 'बिर्तामोड मुक्ति चोकमा आकर्षक नयाँ घर, पूर्व–पश्चिम राजमार्ग नजिक।',
    agent: { name: 'Sagar Bhattarai', phone: '+977 981-4932210', avatar: 'SB', verified: true },
    verified: true,
    featured: true,
    likes: 94,
    views: 4210,
    createdAt: '2026-01-09',
    approval: 'approved',
    lat: 26.641,
    lng: 87.999,
    yearBuilt: 2024,
    parking: 2
  },
  {
    id: 'gj-1002',
    title: 'Highway Touch Commercial Land - Charpane',
    titleNp: 'चारपाने हाइवे जग्गा',
    type: 'jagga',
    listing: 'for_sale',
    priceNpr: 42000000,
    pricePerUnit: '30 Lakh / dhur',
    area: 14,
    areaUnit: 'dhur',
    facing: 'South',
    location: 'Charpane Chowk, Birtamode',
    ward: 'Ward 2',
    tol: 'East-West Highway',
    roadAccess: 'Highway 60ft',
    images: [
      'https://images.pexels.com/photos/34164853/pexels-photo-34164853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
      'https://images.pexels.com/photos/9046498/pexels-photo-9046498.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
    ],
    features: ['Highway Front','Commercial Zone','Electric 3-phase','Flat Plot','Kitta Clear'],
    description: 'Goldmine commercial plot on main East-West highway. Ideal for showroom, bank, hospital. 52ft frontage. Lalpurja ready.',
    descriptionNp: 'चारपाने राजमार्ग छेउ ब्यापारिक जग्गा।',
    agent: { name: 'GharJagga Admin', phone: '+977 980-7940001', avatar: 'GJ', verified: true },
    verified: true,
    featured: true,
    likes: 61,
    views: 3112,
    createdAt: '2026-01-14',
    approval: 'approved',
    lat: 26.649,
    lng: 88.012
  },
  {
    id: 'gj-1003',
    title: 'Spacious Family Home – Sainik Mod',
    titleNp: 'सैनिक मोड पारिवारिक घर',
    type: 'ghar',
    listing: 'for_sale',
    priceNpr: 16800000,
    pricePerUnit: '1.68 Cr',
    area: 7.5,
    areaUnit: 'dhur',
    bedrooms: 4,
    bathrooms: 3,
    floors: 2,
    facing: 'North',
    location: 'Sainik Mod, Birtamode',
    ward: 'Ward 5',
    tol: 'Bhanu Tol',
    roadAccess: '14ft gravel',
    images: [
      'https://images.pexels.com/photos/8082328/pexels-photo-8082328.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
      'https://images.pexels.com/photos/7587828/pexels-photo-7587828.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
    ],
    features: ['Tube Well','Terrace Garden','Separate Kitchen','Quiet Lane'],
    description: 'Well maintained 8-year-old home with big yard. 5 min to Birtamode Bazar. Schools nearby: Green Valley, Arniko.',
    descriptionNp: 'सैनिक मोडमा ४ कोठे सुव्यवस्थित घर।',
    agent: { name: 'Mina Neupane', phone: '+977 984-2634410', avatar: 'MN', verified: true },
    verified: true,
    featured: false,
    likes: 41,
    views: 1983,
    createdAt: '2025-12-22',
    approval: 'approved',
    lat: 26.636,
    lng: 87.993,
    yearBuilt: 2017,
    parking: 1
  },
  {
    id: 'gj-1004',
    title: '2BHK Modern Flat – Hanuman Central Plaza',
    titleNp: 'हनुमान चोक २BHK फ्ल्याट',
    type: 'flat',
    listing: 'for_rent',
    priceNpr: 28000,
    pricePerUnit: 'NPR 28k / mo',
    area: 950,
    areaUnit: 'sqft',
    bedrooms: 2,
    bathrooms: 2,
    floors: 3,
    facing: 'West',
    location: 'Hanuman Chowk, Birtamode',
    ward: 'Ward 1',
    tol: 'Central Plaza',
    roadAccess: 'Blacktopped',
    images: [
      'https://images.pexels.com/photos/8146330/pexels-photo-8146330.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
      'https://images.pexels.com/photos/8082324/pexels-photo-8082324.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
    ],
    features: ['Lift','Generator','24hr Water','Security','Furnished'],
    description: 'Ready to move 2BHK at Birtamode heart. Furnished. Lift & backup power. Market 2 min walk.',
    descriptionNp: 'हनुमान चोकमा भाडामा २BHK फ्ल्याट।',
    agent: { name: 'Raju Shah', phone: '+977 981-6001122', avatar: 'RS', verified: false },
    verified: false,
    featured: false,
    likes: 27,
    views: 1620,
    createdAt: '2026-01-05',
    approval: 'approved',
    lat: 26.643,
    lng: 88.004,
    parking: 1
  },
  {
    id: 'gj-1005',
    title: 'Corner Residential Plot – Anarmani',
    titleNp: 'अनारमनी कर्नर जग्गा',
    type: 'jagga',
    listing: 'for_sale',
    priceNpr: 11500000,
    pricePerUnit: '15.3 Lakh / dhur',
    area: 7.5,
    areaUnit: 'dhur',
    facing: 'East-North Corner',
    location: 'Anarmani, Birtamode-3',
    ward: 'Ward 3',
    tol: 'Sahid Tol',
    roadAccess: '16ft + 12ft',
    images: [
      'https://images.pexels.com/photos/35526264/pexels-photo-35526264.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
      'https://images.pexels.com/photos/14416883/pexels-photo-14416883.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
    ],
    features: ['Corner Plot','Residential Pocket','Drain','Electricity Pole'],
    description: 'Square corner plot in peaceful residential area. Ready for immediate construction. Clear title.',
    descriptionNp: 'अनारमनीमा आवासीय कर्नर जग्गा।',
    agent: { name: 'GharJagga Admin', phone: '+977 980-7940001', avatar: 'GJ', verified: true },
    verified: true,
    featured: false,
    likes: 36,
    views: 1432,
    createdAt: '2026-01-10',
    approval: 'approved',
    lat: 26.632,
    lng: 87.986
  },
  {
    id: 'gj-1006',
    title: 'Showroom Space for Rent – Buspark Road',
    titleNp: 'बसपार्क कमर्शियल सटर',
    type: 'commercial',
    listing: 'for_rent',
    priceNpr: 55000,
    pricePerUnit: 'NPR 55k / mo',
    area: 850,
    areaUnit: 'sqft',
    facing: 'South',
    location: 'Birtamode Buspark',
    ward: 'Ward 6',
    tol: 'Buspark Road',
    roadAccess: '30ft',
    images: [
      'https://images.pexels.com/photos/7031604/pexels-photo-7031604.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
    ],
    features: ['Ground Floor','Glass Front','Toilet','Parking'],
    description: 'High footfall commercial shutter near buspark. Best for mobile/fashion/bank.',
    descriptionNp: 'बसपार्क नजिक व्यापारिक सटर भाडामा।',
    agent: { name: 'Laxmi Prasai', phone: '+977 986-2004411', avatar: 'LP', verified: true },
    verified: true,
    featured: false,
    likes: 18,
    views: 942,
    createdAt: '2025-12-18',
    approval: 'approved',
    lat: 26.645,
    lng: 88.001
  },
  {
    id: 'gj-1007',
    title: 'Laxury Bungalow w/ Garden – Bhadrapur Road',
    titleNp: 'भद्रपुर रोड बङ्गलो',
    type: 'ghar',
    listing: 'for_sale',
    priceNpr: 46000000,
    pricePerUnit: '4.6 Cr',
    area: 1,
    areaUnit: 'kattha',
    bedrooms: 6,
    bathrooms: 5,
    floors: 2,
    facing: 'South-East',
    location: 'Bhadrapur Road, Birtamode',
    ward: 'Ward 8',
    tol: 'Shanti Tol',
    roadAccess: '22ft pitched',
    images: [
      'https://images.pexels.com/photos/7031412/pexels-photo-7031412.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
      'https://images.pexels.com/photos/7031600/pexels-photo-7031600.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
    ],
    features: ['Swimming Prep Area','Smart Home','3 Car Parking','Guest House','CCTV'],
    description: 'Executive bungalow on 1 kattha with manicured lawn. Premium fittings, Italian marble, cinema room.',
    descriptionNp: '१ कठ्ठा मा अलिशान बङ्गलो।',
    agent: { name: 'Amit Dulal', phone: '+977 982-4931199', avatar: 'AD', verified: true },
    verified: true,
    featured: true,
    likes: 120,
    views: 5088,
    createdAt: '2025-11-29',
    approval: 'approved',
    lat: 26.626,
    lng: 88.021,
    yearBuilt: 2023,
    parking: 3
  },
  {
    id: 'gj-1008',
    title: 'Affordable New Build – Adhikari Tol',
    titleNp: 'अधिकारी टोल नयाँ घर',
    type: 'ghar',
    listing: 'for_sale',
    priceNpr: 11200000,
    pricePerUnit: '1.12 Cr',
    area: 5,
    areaUnit: 'dhur',
    bedrooms: 3,
    bathrooms: 2,
    floors: 1.5,
    facing: 'West',
    location: 'Adhikari Tol, Birtamode-7',
    ward: 'Ward 7',
    tol: 'Adhikari Tol',
    roadAccess: '12ft',
    images: [
      'https://images.pexels.com/photos/7031405/pexels-photo-7031405.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
    ],
    features: ['New Construction','Budget Home','Water Tank','Septic'],
    description: 'Perfect first home. Completed 2025. Bank loan facilitation available. 7 min to Mahendra Highway.',
    descriptionNp: 'पहिलो घर किन्नेले रुचाउने।',
    agent: { name: 'Sarita Karki', phone: '+977 984-2688801', avatar: 'SK', verified: false },
    verified: false,
    featured: false,
    likes: 22,
    views: 1114,
    createdAt: '2026-01-18',
    approval: 'approved',
    lat: 26.630,
    lng: 87.997,
    yearBuilt: 2025,
    parking: 1
  },
  {
    id: 'gj-1009',
    title: 'Tea Estate Adjacent Farmland – Garamani',
    titleNp: 'गरामनी खेतीयोग्य जग्गा',
    type: 'jagga',
    listing: 'for_sale',
    priceNpr: 8700000,
    pricePerUnit: '2.9 L / kattha',
    area: 3,
    areaUnit: 'kattha',
    facing: 'East',
    location: 'Garamani, Jhapa',
    ward: 'Ward 9',
    tol: 'Tea Garden East',
    roadAccess: 'Dirt 10ft',
    images: [
      'https://images.pexels.com/photos/34164853/pexels-photo-34164853.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
      'https://images.pexels.com/photos/27745251/pexels-photo-27745251.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
    ],
    features: ['Fertile','Water Irrigation','Flat','Road Access'],
    description: 'Productive agricultural land 6km from Birtamode ringroad. Ideal for farmhouse or future plotting.',
    descriptionNp: 'खेती र फार्महाउस को लागि उपयुक्त जग्गा।',
    agent: { name: 'GharJagga Admin', phone: '+977 980-7940001', avatar: 'GJ', verified: true },
    verified: true,
    featured: false,
    likes: 14,
    views: 672,
    createdAt: '2025-12-03',
    approval: 'pending',
    lat: 26.655,
    lng: 87.969
  },
  {
    id: 'gj-1010',
    title: 'Duplex with Rooftop Terrace – Itabhatta',
    titleNp: 'ईटाभट्टा डुप्लेक्स',
    type: 'ghar',
    listing: 'for_sale',
    priceNpr: 19500000,
    pricePerUnit: '1.95 Cr',
    area: 8,
    areaUnit: 'dhur',
    bedrooms: 4,
    bathrooms: 3,
    floors: 2,
    facing: 'North-East',
    location: 'Itabhatta, Birtamode',
    ward: 'Ward 6',
    tol: 'Buddha Tol',
    roadAccess: '16ft pitched',
    images: [
      'https://images.pexels.com/photos/7031408/pexels-photo-7031408.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
      'https://images.pexels.com/photos/7587470/pexels-photo-7587470.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
    ],
    features: ['Rooftop Party','Store Room','Balcony x3','Car Porch'],
    description: 'Bright duplex, 2 living rooms, modern tiles, false ceiling LEDs. Walk to Itabhatta Chowk.',
    descriptionNp: 'उज्यालो डुप्लेक्स घर।',
    agent: { name: 'Sagar Bhattarai', phone: '+977 981-4932210', avatar: 'SB', verified: true },
    verified: true,
    featured: true,
    likes: 55,
    views: 2321,
    createdAt: '2026-01-08',
    approval: 'approved',
    lat: 26.639,
    lng: 88.015,
    yearBuilt: 2022,
    parking: 1
  },
  {
    id: 'gj-1011',
    title: '3 aana city plot – Sanischare Road',
    titleNp: 'शनिश्चरे रोड घडेरी',
    type: 'jagga',
    listing: 'for_sale',
    priceNpr: 9800000,
    pricePerUnit: '32.6 L / aana',
    area: 3,
    areaUnit: 'aana',
    facing: 'South',
    location: 'Sanischare Road, Birtamode',
    ward: 'Ward 5',
    tol: 'Old Baniyani Line',
    roadAccess: '18ft',
    images: [
      'https://images.pexels.com/photos/31135975/pexels-photo-31135975.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
    ],
    features: ['City Center','Rectangular','Blacktopped Road','Wall Fenced'],
    description: 'Rare inner-city freehold aana plot. 300m to B&C. Electric pole front.',
    descriptionNp: 'सहर भित्र ३ आना घडेरी।',
    agent: { name: 'Mina Neupane', phone: '+977 984-2634410', avatar: 'MN', verified: true },
    verified: true,
    featured: false,
    likes: 31,
    views: 1204,
    createdAt: '2026-01-20',
    approval: 'approved',
    lat: 26.6405,
    lng: 87.9995
  },
  {
    id: 'gj-1012',
    title: 'Studio Apartment – Rent Students Friendly',
    titleNp: 'विद्यार्थी कोठा भाडा',
    type: 'flat',
    listing: 'for_rent',
    priceNpr: 9000,
    pricePerUnit: 'NPR 9k / mo',
    area: 260,
    areaUnit: 'sqft',
    bedrooms: 1,
    bathrooms: 1,
    floors: 2,
    facing: 'East',
    location: 'Birtamode Campus Road',
    ward: 'Ward 4',
    tol: 'Campus Line',
    roadAccess: 'Lane',
    images: [
      'https://images.pexels.com/photos/6077368/pexels-photo-6077368.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
    ],
    features: ['Bike Parking','Water 24h','Wifi','Single Kit'],
    description: 'Clean studio near MBM Campus. Perfect for students/couple. Deposit 1 month only.',
    descriptionNp: 'क्याम्पस नजिक सफा कोठा।',
    agent: { name: 'Raju Shah', phone: '+977 981-6001122', avatar: 'RS', verified: false },
    verified: false,
    featured: false,
    likes: 9,
    views: 754,
    createdAt: '2026-01-22',
    approval: 'approved',
    lat: 26.644,
    lng: 87.994,
    parking: 0
  }
]

const seedInquiries: Inquiry[] = [
  { id:'inq-1', propertyId:'gj-1001', name:'Bishal Rai', phone:'9842xxxxxx', message:'Is price negotiable? Loan document available?', date:'2026-01-21', status:'new' },
  { id:'inq-2', propertyId:'gj-1007', name:'Anita Ghimire', phone:'9801xxxxxx', message:'Site visit Saturday 11am.', date:'2026-01-20', status:'contacted' },
  { id:'inq-3', propertyId:'gj-1002', name:'Prabin Dahal', phone:'9867xxxxxx', message:'Commercial zoning paper?', date:'2026-01-19', status:'new' },
]

/* ---------- Helpers ---------- */

const formatNpr = (n:number) => {
  if (n >= 10000000) return `रू ${(n/10000000).toFixed(2)} करोड`
  if (n >= 100000) return `रू ${(n/100000).toFixed(1)} लाख`
  return new Intl.NumberFormat('en-IN').format(n)
}
const formatNprShort = (n:number) => {
  if(n>=10000000) return `Cr ${(n/10000000).toFixed(2)}`
  if(n>=100000) return `${(n/100000).toFixed(1)}L`
  return n.toLocaleString('en-IN')
}
const typeLabelEn: Record<PropertyType,string> = { ghar:'House', jagga:'Land', flat:'Apartment', commercial:'Commercial' }

const nepaliLocations = [
  'All Birtamode','Hanuman Chowk','Mukti Chowk','Charpane','Sainik Mod','Anarmani','Itabhatta','Bhadrapur Road','Garamani','Sanischare Road','Buspark'
]

/* ---------- App ---------- */
export default function App(){
  // global style
  useEffect(()=>{
    const style = document.createElement('style')
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap');
      body { font-family: "Plus Jakarta Sans", "Noto Sans Devanagari", system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; }
      .np { font-family: "Noto Sans Devanagari", "Plus Jakarta Sans", system-ui, sans-serif; }
      ::-webkit-scrollbar { width: 9px; height: 9px; }
      ::-webkit-scrollbar-thumb { background:#cfd8bf; border-radius: 999px; }
      ::-webkit-scrollbar-track { background: #f5f5f1; }
    `
    document.head.appendChild(style)
    return ()=>{ document.head.removeChild(style) }
  }, [])

  // Data store
  const [properties, setProperties] = useState<Property[]>(()=>{
    const s = localStorage.getItem('gj_props_v8')
    if(s) try { return JSON.parse(s)} catch {}
    return seedProperties
  })
  useEffect(()=>{ localStorage.setItem('gj_props_v8', JSON.stringify(properties)) },[properties])

  const [inquiries, setInquiries] = useState<Inquiry[]>(()=>{
    const s = localStorage.getItem('gj_inq_v3')
    if(s) try { return JSON.parse(s)} catch {}
    return seedInquiries
  })
  useEffect(()=>{ localStorage.setItem('gj_inq_v3', JSON.stringify(inquiries)) },[inquiries])

  // Auth
  const [user, setUser] = useState<AuthUser | null>(()=>{
    const s = localStorage.getItem('gj_user')
    return s ? JSON.parse(s) : null
  })
  useEffect(()=>{ if(user) localStorage.setItem('gj_user', JSON.stringify(user)); else localStorage.removeItem('gj_user') },[user])

  // UI state
  const [view, setView] = useState<'home'|'listings'|'dashboard'>('home')
  const [mobileNav, setMobileNav] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState<Property|null>(null)

  // filters
  const [listingMode, setListingMode] = useState<ListingStatus|'all'>('all')
  const [typeFilter, setTypeFilter] = useState<PropertyType|'all'>('all')
  const [locFilter, setLocFilter] = useState('All Birtamode')
  const [q, setQ] = useState('')
  const [priceMax, setPriceMax] = useState<number>(50000000)
  const [bedsMin, setBedsMin] = useState(0)
  const [showFilters, setShowFilters] = useState(false)

  // likes / saved / compare
  const [liked, setLiked] = useState<string[]>(()=> JSON.parse(localStorage.getItem('gj_liked')||'[]'))
  const [saved, setSaved] = useState<string[]>(()=> JSON.parse(localStorage.getItem('gj_saved')||'[]'))
  const [compare, setCompare] = useState<string[]>([])
  useEffect(()=> localStorage.setItem('gj_liked', JSON.stringify(liked)), [liked])
  useEffect(()=> localStorage.setItem('gj_saved', JSON.stringify(saved)), [saved])

  const filtered = useMemo(()=>{
    return properties
      .filter(p=> p.approval==='approved' || (user?.role==='admin'))
      .filter(p => listingMode==='all' ? true : p.listing===listingMode)
      .filter(p => typeFilter==='all' ? true : p.type===typeFilter)
      .filter(p => locFilter==='All Birtamode' ? true : p.location.toLowerCase().includes(locFilter.toLowerCase().replace('All Birtamode','')))
      .filter(p => p.priceNpr <= priceMax)
      .filter(p => bedsMin===0 ? true : (p.bedrooms ?? 0) >= bedsMin)
      .filter(p => q.trim()==='' ? true : (p.title+ ' '+p.titleNp+' '+p.location+' '+p.tol).toLowerCase().includes(q.toLowerCase()))
  },[properties, listingMode, typeFilter, locFilter, priceMax, bedsMin, q, user])

  const toast = (msg:string) => {
    const t = document.getElementById('gj-toast')
    if(!t) return
    t.textContent = msg
    t.classList.remove('opacity-0','translate-y-3')
    setTimeout(()=> t.classList.add('opacity-0','translate-y-3'), 2500)
  }

  const toggleLike = (id:string, e?:React.MouseEvent)=>{
    e?.stopPropagation()
    if(!user){ setLoginOpen(true); return }
    setLiked(l => l.includes(id) ? l.filter(x=>x!==id) : [...l,id])
    toast(liked.includes(id) ? 'Removed from likes' : 'Added to likes ♡')
  }
  const toggleSave = (id:string, e?:React.MouseEvent)=>{
    e?.stopPropagation()
    if(!user){ setLoginOpen(true); return }
    setSaved(s => s.includes(id) ? s.filter(x=>x!==id) : [...s,id])
    toast(saved.includes(id) ? 'Unsaved' : 'Saved to collection')
  }
  const toggleCompare = (id:string)=>{
    setCompare(c => c.includes(id) ? c.filter(x=>x!==id) : c.length<3 ? [...c,id] : c)
    if(compare.length>=3 && !compare.includes(id)) toast('Compare max 3 properties')
  }

  const doLogin = (role:'user'|'admin')=>{
    const u:AuthUser = role==='admin'
      ? { id:'adm1', name:'Prakash Admin', email:'admin@gharjagga.com', role:'admin', avatar:'PA', phone:'9807940001'}
      : { id:'usr1', name:'Aarav Sharma', email:'aarav@email.com', role:'user', avatar:'AS', phone:'9842011122'}
    setUser(u)
    setLoginOpen(false)
    setView(role==='admin' ? 'dashboard' : 'home')
    toast(`Namaste, ${u.name.split(' ')[0]}!`)
  }

  return (
    <div className="min-h-screen bg-[#fbf9f4] text-[#1b2216]">
      {/* Top Ribbon */}
      <div className="w-full bg-[#183013] text-[#e9f5d8] text-[12.5px]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-7 py-[9px] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> बिर्तामोड, झापा • Birtamode, Jhapa, Nepal</span>
            <span className="hidden sm:inline opacity-80">। 1,842 verified listings</span>
          </div>
          <div className="flex items-center gap-4 text-[11.5px]">
            <span className="hidden sm:inline">☎ +977 23-540112</span>
            <span className="hidden sm:inline">WhatsApp 980-7940001</span>
            <span className="opacity-80">नेपाली • English</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-[#fbf9f4]/92 border-b border-[#e5e3d8]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-7 h-[74px] flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={()=> setView('home')} className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-[16px] bg-[#205017] flex items-center justify-center shadow-[0_2px_10px_rgba(20,70,20,.22)]">
                <Home className="text-white w-[20px] h-[20px]" />
              </div>
              <div className="leading-tight">
                <div className="text-[20px] font-[800] tracking-[-0.012em] text-[#192313]">घर जग्गा</div>
                <div className="text-[11.5px] font-[700] text-[#3d7b28] tracking-[0.095em] -mt-0.5">BIRTAMODE</div>
              </div>
            </button>
            <nav className="hidden lg:flex items-center gap-7 text-[15px] text-[#34402a] font-[550]">
              <button onClick={()=>{setView('listings'); setListingMode('for_sale'); setTypeFilter('all')}} className="hover:text-[#236b17] flex items-center gap-1">Buy <ChevronDown className="w-3.5 h-3.5"/></button>
              <button onClick={()=>{setView('listings'); setListingMode('for_rent')}} className="hover:text-[#236b17]">Rent</button>
              <button onClick={()=>{setView('listings'); setTypeFilter('jagga')}} className="hover:text-[#236b17]">Land / Jagga</button>
              <button className="hover:text-[#236b17]">Agents</button>
              <button className="hover:text-[#236b17]">EMI Calculator</button>
              <button className="hover:text-[#236b17]">Projects</button>
            </nav>
          </div>

          <div className="flex items-center gap-[14px]">
            <button onClick={()=> user ? setView('dashboard') : setLoginOpen(true)} className="relative hidden sm:flex items-center gap-2 text-[13.8px] text-[#274021]">
              <Heart className={`w-[18px] h-[18px] ${liked.length>0? 'fill-[#f04f3b] text-[#f04f3b]':''}`} />
              <span className="font-[600]">Saved</span>
              {liked.length>0 && <span className="text-[11px] bg-[#f8e07a] px-[6px] py-[1px] rounded-full">{liked.length}</span>}
            </button>
            <button onClick={()=> setCompare([])} className="hidden md:flex items-center gap-2 text-[13.8px] text-[#274021] font-[600]">
              <ArrowRightLeft className="w-4 h-4" />
              Compare {compare.length>0 && `(${compare.length})`}
            </button>
            {!user ? (
              <>
                <button onClick={()=>setLoginOpen(true)} className="text-[14px] font-[650] text-[#24461b] hidden sm:block">Log in</button>
                <button onClick={()=>setLoginOpen(true)} className="bg-[#256f19] hover:bg-[#1f5e15] text-white px-[18px] py-[10px] rounded-[14px] text-[14px] font-[700] shadow-sm">
                  Post Free Ad
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <button onClick={()=>setView('dashboard')} className="flex items-center gap-2 px-3 py-[8px] rounded-xl border border-[#dfe4d5] bg-white">
                  <div className="w-8 h-8 rounded-[10px] bg-[#e5efd9] flex items-center justify-center text-[12px] font-[800] text-[#2d6b19]">{user.avatar}</div>
                  <div className="hidden sm:block text-left leading-tight">
                    <div className="text-[12.5px] text-[#5a6b50]">{user.role}</div>
                    <div className="text-[13.7px] font-[700]">{user.name.split(' ')[0]}</div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500"/>
                </button>
                <button onClick={()=>{ setUser(null); setView('home'); toast('Logged out') }} className="text-slate-500 hover:text-slate-700"><LogOut className="w-4 h-4"/></button>
              </div>
            )}
            <button className="lg:hidden" onClick={()=>setMobileNav(!mobileNav)}><Menu className="w-[22px] h-[22px]"/></button>
          </div>
        </div>
        {mobileNav && (
          <div className="lg:hidden border-t border-[#e6e3d7] bg-white px-5 py-4">
            <div className="grid gap-3 text-[15px] text-[#283721]">
              <button onClick={()=>{setView('listings'); setListingMode('for_sale'); setMobileNav(false)}}>Buy</button>
              <button onClick={()=>{setView('listings'); setListingMode('for_rent'); setMobileNav(false)}}>Rent</button>
              <button onClick={()=>{setView('listings'); setTypeFilter('jagga'); setMobileNav(false)}}>Land</button>
              <button onClick={()=>{setView('dashboard'); setMobileNav(false)}}>Dashboard</button>
            </div>
          </div>
        )}
      </header>

      {/* VIEWS */}
      {view === 'home' && (
        <main>
          {/* Hero */}
          <section className="relative">
            <div className="max-w-[1220px] mx-auto px-4 sm:px-7 pt-12 sm:pt-[72px] pb-8">
              <div className="grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-2 bg-[#eef6e4] border border-[#dbe8c9] text-[#236419] px-[13px] py-[7px] rounded-full text-[12.8px] font-[680]">
                    <Sparkles className="w-3.5 h-3.5"/> झापाको #1 रियल इस्टेट पोर्टल • Jhapa’s trusted since 2016
                  </div>
                  <h1 className="mt-5 text-[38px] sm:text-[54px] leading-[0.98] tracking-[-0.018em] font-[800] text-[#172113]">
                    Find your <span className="text-[#25741a]">Ghar & Jagga</span><br/>
                    in Birtamode
                  </h1>
                  <p className="text-[16.5px] text-[#4e5d43] mt-5 max-w-[540px] leading-relaxed">
                    Verified houses, land plots, and rental flats across Birtamode, Charpane, Anarmani & Jhapa.
                    <span className="np"> घर जग्गा बिर्तामोड — भरोसा योग्य।</span>
                  </p>

                  <div className="flex flex-wrap items-center gap-6 mt-7 text-[13.5px] font-[620] text-[#33402a]">
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-[17px] h-[17px] text-[#27902d]"/>100% Lalpurja verified</div>
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-[17px] h-[17px] text-[#27902d]"/>Free site visit</div>
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-[17px] h-[17px] text-[#27902d]"/>Bank loan assist</div>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="relative rounded-[30px] overflow-hidden shadow-[0_24px_70px_rgba(22,41,10,0.18)]">
                    <img src="https://images.pexels.com/photos/34436808/pexels-photo-34436808.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1100" alt="Birtamode" className="w-full h-[380px] sm:h-[430px] object-cover"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a08]/58 via-[#0f1a08]/14 to-transparent"/>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-white/95 backdrop-blur rounded-[22px] p-4 flex items-center gap-5 shadow-xl">
                        <div className="text-[12px] leading-tight text-[#57704b]">
                          Active today<br/>
                          <span className="text-[24px] font-[800] text-[#182913]">1,842</span>
                        </div>
                        <div className="h-10 w-px bg-[#e3e6d9]"/>
                        <div className="text-[12px] leading-tight text-[#57704b]">
                          Avg. price<br/>
                          <span className="text-[20px] font-[800] text-[#182913]">रू 1.72 Cr</span>
                        </div>
                        <div className="ml-auto hidden sm:flex items-center gap-2 text-[12.5px] font-[700] text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-[7px] rounded-full">
                          <TrendingUp className="w-3.5 h-3.5"/> +6.4% YoY
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Search Bar */}
              <div className="mt-10 bg-white border border-[#e3e1d3] rounded-[28px] shadow-[0_18px_48px_rgba(40,40,20,.07)] p-[18px] sm:p-[24px]">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {(['all','for_sale','for_rent'] as const).map(m=>(
                    <button key={m}
                      onClick={()=> setListingMode(m)}
                      className={`px-[15px] py-[9px] rounded-full text-[13.6px] font-[700] transition ${listingMode===m ? 'bg-[#1f5b16] text-white shadow' : 'bg-[#f3f2ea] text-[#3b4b2e] hover:bg-[#e9e8da]'}`}
                    >
                      {m==='all' ? 'All' : m==='for_sale' ? 'Buy' : 'Rent'}
                    </button>
                  ))}
                  <div className="ml-auto text-[12px] text-[#6c7b60] hidden sm:block">⭐ 4.8/5 • 3.1k trusted sellers</div>
                </div>

                <div className="grid lg:grid-cols-12 gap-3">
                  <div className="lg:col-span-4 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#859476]"/>
                    <input
                      value={q}
                      onChange={e=>setQ(e.target.value)}
                      placeholder="Search: Mukti Chowk, 4BHK, घडेरी..."
                      className="w-full pl-10 pr-4 py-[13px] rounded-[14px] border border-[#d9dacc] bg-[#fbfaf6] outline-none focus:ring-2 focus:ring-[#a8d48d] text-[14.5px]"
                    />
                  </div>
                  <select value={typeFilter} onChange={e=>setTypeFilter(e.target.value as any)} className="lg:col-span-2 px-4 py-[13px] rounded-[14px] border border-[#d9dacc] bg-[#fbfaf6] text-[14px]">
                    <option value="all">All Types</option>
                    <option value="ghar">घर / House</option>
                    <option value="jagga">जग्गा / Land</option>
                    <option value="flat">फ्ल्याट</option>
                    <option value="commercial">कमर्सियल</option>
                  </select>
                  <select value={locFilter} onChange={e=>setLocFilter(e.target.value)} className="lg:col-span-3 px-4 py-[13px] rounded-[14px] border border-[#d9dacc] bg-[#fbfaf6] text-[14px]">
                    {nepaliLocations.map(l => <option key={l}>{l}</option>)}
                  </select>
                  <button
                    onClick={()=>{ setView('listings') }}
                    className="lg:col-span-3 bg-[#256f19] hover:bg-[#1f5c15] text-white rounded-[14px] py-[13px] text-[15px] font-[750] flex items-center justify-center gap-2 shadow"
                  >
                    <Search className="w-4 h-4"/> Search {filtered.length} homes
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-[15px] text-[12.8px] text-[#607056]">
                  <button onClick={()=>setShowFilters(!showFilters)} className="flex items-center gap-1.5 px-3 py-[7px] rounded-full border border-[#d9dbc7] bg-[#fbfaf6] hover:bg-white">
                    <SlidersHorizontal className="w-3.5 h-3.5"/> Advanced filters {showFilters ? '▲':'▼'}
                  </button>
                  <span>Quick: </span>
                  <button onClick={()=>{setTypeFilter('jagga'); setView('listings')}} className="px-[11px] py-[6px] rounded-full bg-[#f3f5ee] hover:bg-[#e6ebdb]">Highway Jagga</button>
                  <button onClick={()=>{setBedsMin(4); setTypeFilter('ghar'); setView('listings')}} className="px-[11px] py-[6px] rounded-full bg-[#f3f5ee] hover:bg-[#e6ebdb]">4BHK+</button>
                  <button onClick={()=>{setListingMode('for_rent'); setView('listings')}} className="px-[11px] py-[6px] rounded-full bg-[#f3f5ee] hover:bg-[#e6ebdb]">Under 30k</button>
                  <button onClick={()=>{setPriceMax(15000000); setView('listings')}} className="px-[11px] py-[6px] rounded-full bg-[#f3f5ee] hover:bg-[#e6ebdb]">Budget ≤1.5Cr</button>
                  <div className="ml-auto hidden md:flex items-center gap-2 text-[#45553a]">
                    <ShieldCheck className="w-4 h-4 text-emerald-600"/> Lalpurja verified • 0% brokerage direct
                  </div>
                </div>

                {showFilters && (
                  <div className="grid md:grid-cols-4 gap-5 pt-5 mt-[18px] border-t border-[#eceadb]">
                    <div>
                      <div className="text-[12px] font-[700] text-[#485740] mb-1">Max Budget</div>
                      <input type="range" min={500000} max={50000000} step={500000} value={priceMax} onChange={e=>setPriceMax(+e.target.value)} className="w-full accent-[#2a7b1a]"/>
                      <div className="text-[13px] font-[700] text-[#1d3314]">{formatNpr(priceMax)}</div>
                    </div>
                    <div>
                      <div className="text-[12px] font-[700] text-[#485740] mb-1">Min Bedrooms</div>
                      <div className="flex gap-1.5">
                        {[0,1,2,3,4,5].map(b=>(
                          <button key={b} onClick={()=>setBedsMin(b)} className={`px-[11px] py-[8px] rounded-[11px] border text-[13px] font-[650] ${bedsMin===b ? 'bg-[#1f5b16] text-white border-[#1f5b16]':'border-[#d5d7c9] bg-white text-[#2d3a23]'}`}>{b===0?'Any':b+'+'}</button>
                        ))}
                      </div>
                    </div>
                    <div className="md:col-span-2 text-[12.6px] text-[#5b6b4e] leading-relaxed pt-[18px]">
                      Tip: Add <b>“Enlist your property”</b> free — verified in 6 hrs. Photos, map pin & loan papers support.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Featured */}
          <section className="max-w-[1220px] mx-auto px-4 sm:px-7 pb-6">
            <div className="flex items-end justify-between mb-5">
              <div>
                <div className="text-[12.5px] font-[750] text-[#4d8d31] uppercase tracking-wider">Featured in Birtamode</div>
                <h2 className="text-[28px] sm:text-[34px] font-[800] tracking-[-0.015em] text-[#151f0f]">Handpicked Ghar & Jagga</h2>
              </div>
              <button onClick={()=>setView('listings')} className="text-[14px] font-[700] text-[#246616] hover:underline flex items-center gap-1">View all <ChevronRight className="w-4 h-4"/></button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-[22px]">
              {filtered.filter(p=>p.featured).slice(0,6).map(p=>(
                <PropertyCard key={p.id} p={p}
                  liked={liked.includes(p.id)}
                  saved={saved.includes(p.id)}
                  onLike={(e)=>toggleLike(p.id, e)}
                  onSave={(e)=>toggleSave(p.id, e)}
                  onOpen={()=>setSelectedProperty(p)}
                  onCompare={()=>toggleCompare(p.id)}
                  compareActive={compare.includes(p.id)}
                />
              ))}
            </div>
          </section>

          {/* Localities strip */}
          <section className="max-w-[1220px] mx-auto px-4 sm:px-7 py-10">
            <h3 className="text-[22px] font-[800] text-[#172112] mb-4">Explore Birtamode localities</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-[13.8px]">
              {[
                ['Hanuman Chowk','422 listings','+5.2%'],
                ['Mukti Chowk','318','+4.1%'],
                ['Charpane','191','+7.8%'],
                ['Sainik Mod','254','+3.7%'],
                ['Anarmani','176','+6.9%'],
                ['Bhadrapur Rd','138','+4.9%'],
              ].map(([n,c,g])=>(
                <div key={n} className="bg-white border border-[#e6e4d6] rounded-[18px] px-4 py-[16px] hover:shadow-md transition cursor-pointer"
                  onClick={()=>{ setLocFilter(n); setView('listings') }}>
                  <div className="font-[740] text-[#1a2514]">{n}</div>
                  <div className="text-[12.4px] text-[#667759] mt-1">{c}</div>
                  <div className="text-[11.5px] text-emerald-700 mt-1">{g} price trend</div>
                </div>
              ))}
            </div>
          </section>

          {/* trust bars */}
          <section className="bg-[#f4f3eb] border-y border-[#e5e2cf]">
            <div className="max-w-[1220px] mx-auto px-4 sm:px-7 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-[14px] text-[#33412a]">
              {[
                ['Lalpurja Verify', 'Every listing checked with मालपोत', <ShieldCheck key={1} className="w-5 h-5 text-[#22863a"/>],
                ['0% Brokerage', 'Direct owner & verified agents', <Wallet key={2} className="w-5 h-5 text-[#22863a"/>],
                ['Bank Loan Help', 'Nabil, NMB, Global IME partners', <Calculator key={3} className="w-5 h-5 text-[#22863a"/>],
                ['Site Visit Free', 'Bike ride, drone shoot, 360°', <Compass key={4} className="w-5 h-5 text-[#22863a"/>],
              ].map(([title, desc, icon])=>(
                <div key={title as string} className="flex gap-3 items-start bg-white rounded-[20px] border border-[#e5e1d0] px-[18px] py-[16px]">
                  <div className="mt-0.5">{icon}</div>
                  <div>
                    <div className="font-[750] text-[#1b2a13]">{title}</div>
                    <div className="text-[13px] text-[#5b6c4d] mt-0.5">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* All listings preview */}
          <section className="max-w-[1220px] mx-auto px-4 sm:px-7 py-12">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[22px] sm:text-[26px] font-[800] text-[#16220f]">Latest in Birtamode — {filtered.length} active</h3>
              <div className="text-[13px] text-[#5d6e52]">Sort: Recent</div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-[22px]">
              {filtered.slice(0,9).map(p=>(
                <PropertyCard key={p.id} p={p}
                  liked={liked.includes(p.id)}
                  saved={saved.includes(p.id)}
                  onLike={(e)=>toggleLike(p.id, e)}
                  onSave={(e)=>toggleSave(p.id, e)}
                  onOpen={()=>setSelectedProperty(p)}
                  onCompare={()=>toggleCompare(p.id)}
                  compareActive={compare.includes(p.id)}
                />
              ))}
            </div>
            <div className="text-center mt-8">
              <button onClick={()=>setView('listings')} className="px-6 py-[12px] rounded-[14px] border border-[#cfd5bf] bg-white font-[700] text-[#26411a] hover:bg-[#f6f7f1]">View full catalog →</button>
            </div>
          </section>
        </main>
      )}

      {/* Listings view */}
      {view==='listings' && (
        <main className="max-w-[1220px] mx-auto px-4 sm:px-7 py-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <div className="text-[12.5px] text-[#5c714e] font-[620]">Birtamode • Jhapa • Koshi Province</div>
              <h2 className="text-[26px] sm:text-[30px] font-[810] tracking-[-0.015em] text-[#15200e]">
                {listingMode==='for_rent' ? 'Rentals' : listingMode==='for_sale' ? 'For Sale' : 'All Properties'} {typeFilter!=='all' ? `• ${typeLabelEn[typeFilter]}`:''}
              </h2>
            </div>
            <div className="text-[13.5px] text-[#545f48]">{filtered.length} results • Updated {new Date().toLocaleDateString('en-GB')}</div>
          </div>

          {/* inline filters */}
          <div className="bg-white border border-[#e1dec9] rounded-[18px] px-[14px] py-[13px] mb-6 flex flex-wrap gap-[10px] items-center">
            <select value={typeFilter} onChange={e=>setTypeFilter(e.target.value as any)} className="px-3 py-[9px] rounded-[11px] border border-[#d9d8c9] text-[13.5px] bg-[#fdfdf8]">
              <option value="all">All types</option>
              <option value="ghar">House</option>
              <option value="jagga">Land</option>
              <option value="flat">Flat</option>
              <option value="commercial">Commercial</option>
            </select>
            <select value={locFilter} onChange={e=>setLocFilter(e.target.value)} className="px-3 py-[9px] rounded-[11px] border border-[#d9d8c9] text-[13.5px] bg-[#fdfdf8]">
              {nepaliLocations.map(l=> <option key={l}>{l}</option>)}
            </select>
            <input placeholder="Keyword…" value={q} onChange={e=>setQ(e.target.value)} className="px-3 py-[9px] rounded-[11px] border border-[#d9d8c9] text-[13.5px] bg-[#fdfdf8] w-[190px]"/>
            <div className="ml-auto flex items-center gap-2">
              {(['all','for_sale','for_rent'] as const).map(m=>(
                <button key={m} onClick={()=>setListingMode(m)} className={`px-3 py-[8px] rounded-[11px] text-[13px] font-[700] ${listingMode===m ? 'bg-[#214f17] text-white':'bg-[#f2f3ea] text-[#33412a]'}`}>
                  {m==='all'?'All': m==='for_sale'?'Buy':'Rent'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-[22px]">
            {filtered.map(p=>(
              <PropertyCard key={p.id} p={p}
                liked={liked.includes(p.id)}
                saved={saved.includes(p.id)}
                onLike={(e)=>toggleLike(p.id, e)}
                onSave={(e)=>toggleSave(p.id, e)}
                onOpen={()=>setSelectedProperty(p)}
                onCompare={()=>toggleCompare(p.id)}
                compareActive={compare.includes(p.id)}
              />
            ))}
          </div>
          {filtered.length===0 && (
            <div className="text-center py-20 text-[#627158]">No matches — try relaxing filters.</div>
          )}
        </main>
      )}

      {/* DASHBOARD */}
      {view==='dashboard' && (
        <div className="max-w-[1220px] mx-auto px-4 sm:px-7 py-8">
          {!user ? (
            <div className="text-center py-20">
              <div className="text-[22px] font-[750] mb-3">Login required</div>
              <button onClick={()=>setLoginOpen(true)} className="bg-[#24641a] text-white px-5 py-[11px] rounded-xl font-[700]">Open login</button>
            </div>
          ) : user.role==='admin' ? (
            <AdminPanel
              properties={properties}
              setProperties={setProperties}
              inquiries={inquiries}
              setInquiries={setInquiries}
              toast={toast}
            />
          ) : (
            <UserPanel
              user={user}
              properties={properties}
              setProperties={setProperties}
              likedIds={liked}
              savedIds={saved}
              onOpenProperty={(p)=> setSelectedProperty(p)}
              toast={toast}
            />
          )}
        </div>
      )}

      {/* Compare dock */}
      {compare.length>0 && (
        <div className="fixed bottom-[18px] left-1/2 -translate-x-1/2 z-40 bg-[#111b0f] text-[#e2f7cc] rounded-[20px] shadow-2xl px-[16px] py-[12px] flex items-center gap-[14px] border border-[#26381e] max-w-[95vw]">
          <div className="text-[12.5px]">Compare</div>
          <div className="flex items-center gap-2">
            {compare.map(id=>{
              const pr = properties.find(x=>x.id===id)
              if(!pr) return null
              return (
                <div key={id} className="w-[54px] h-[44px] rounded-[10px] overflow-hidden relative">
                  <img src={pr.images[0]} className="w-full h-full object-cover"/>
                  <button onClick={()=>toggleCompare(id)} className="absolute -top-1 -right-1 bg-black/70 rounded-full p-[2px]"><X className="w-[12px] h-[12px] text-white"/></button>
                </div>
              )
            })}
            {Array.from({length:3-compare.length}).map((_,i)=>(
              <div key={i} className="w-[54px] h-[44px] rounded-[10px] border border-dashed border-[#35502a] bg-[#162411]"/>
            ))}
          </div>
          <button
            onClick={()=> toast('Compare table opens in full version — ' + compare.join(', '))}
            className="bg-[#aaf05e] text-[#12240c] px-4 py-[9px] rounded-[12px] text-[13.5px] font-[800]"
          >Compare now</button>
          <button onClick={()=>setCompare([])} className="text-[#a7c79a]"><X className="w-4 h-4"/></button>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-14 border-t border-[#e4e1cf] bg-[#f5f4e9]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-7 py-12 grid md:grid-cols-4 gap-10 text-[14px] text-[#485841]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-[12px] bg-[#205118] flex items-center justify-center text-white font-[800]">घ</div>
              <div className="font-[800] text-[#1a2a12] text-[17px]">Ghar Jagga<br/><span className="text-[11px] tracking-widest text-[#4b8236]">BIRTAMODE</span></div>
            </div>
            <div className="leading-relaxed">Jhapa’s most trusted ghar-jagga platform. Verified listings, direct owners, EMI partners, and free site visits across Eastern Nepal.</div>
          </div>
          <div>
            <div className="font-[750] text-[#1b2a15] mb-2">Explore</div>
            <ul className="space-y-[9px]">
              <li>Buy House Birtamode</li>
              <li>Land / Ghaderi</li>
              <li>Flat / Room Rent</li>
              <li>Commercial Space</li>
              <li>New Projects</li>
            </ul>
          </div>
          <div>
            <div className="font-[750] text-[#1b2a15] mb-2">Tools</div>
            <ul className="space-y-[9px]">
              <li>EMI Calculator</li>
              <li>Area Converter (aana / dhur)</li>
              <li>Lalpurja Check</li>
              <li>List your property FREE</li>
              <li>Agent login</li>
            </ul>
          </div>
          <div>
            <div className="font-[750] text-[#1b2a15] mb-2">Contact</div>
            <div className="space-y-1">
              <div>Birtamode-4, Jhapa, Nepal</div>
              <div>+977 23-540112</div>
              <div>hello@gharjaggabirtamode.com</div>
              <div className="pt-2">Mon–Sat 9am–6pm</div>
            </div>
          </div>
        </div>
        <div className="border-t border-[#e0ddc8] py-5 text-center text-[12.5px] text-[#6b7c60]">
          © 2026 Ghar Jagga Birtamode • Made in Jhapa with ☕ • NPR prices • Terms • Privacy
        </div>
      </footer>

      {/* Property detail modal */}
      {selectedProperty && (
        <PropertyModal
          p={selectedProperty}
          onClose={()=> setSelectedProperty(null)}
          liked={liked.includes(selectedProperty.id)}
          saved={saved.includes(selectedProperty.id)}
          onLike={()=> toggleLike(selectedProperty.id)}
          onSave={()=> toggleSave(selectedProperty.id)}
          onInquiry={(msg,name,phone)=>{
            const inq:Inquiry = { id:'inq-'+Date.now(), propertyId:selectedProperty.id, name: name||'Guest', phone: phone||'—', message: msg, date: new Date().toISOString().slice(0,10), status:'new' }
            setInquiries(i=>[inq, ...i])
            toast('Inquiry sent • Agent will call in 30 min')
          }}
        />
      )}

      {/* Login modal */}
      {loginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={()=>setLoginOpen(false)} />
          <div className="relative bg-white rounded-[26px] w-full max-w-[500px] shadow-2xl border border-[#e7e4d4] overflow-hidden">
            <div className="px-7 py-6 border-b border-[#eeeade] flex items-center justify-between">
              <div>
                <div className="text-[21px] font-[800] text-[#1b2913]">Login to Ghar Jagga</div>
                <div className="text-[13px] text-[#66795d]">User dashboard • Like • Save • Enlist</div>
              </div>
              <button onClick={()=>setLoginOpen(false)} className="p-2 hover:bg-[#f4f2e7] rounded-xl"><X className="w-5 h-5"/></button>
            </div>
            <div className="px-7 py-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <button onClick={()=>doLogin('user')} className="border border-[#d6ddc8] rounded-[16px] px-4 py-[16px] text-left hover:bg-[#f8faf4] transition">
                  <div className="text-[13px] text-[#637455]">User Account</div>
                  <div className="font-[740] text-[#1b2915]">Buyer / Renter</div>
                  <div className="text-[12px] mt-1 text-[#6b7c60]">user@gharjagga.com · user123</div>
                </button>
                <button onClick={()=>doLogin('admin')} className="border border-[#d6ddc8] rounded-[16px] px-4 py-[16px] text-left hover:bg-[#f8faf4] transition">
                  <div className="text-[13px] text-[#637455]">Admin Panel</div>
                  <div className="font-[740] text-[#1b2915]">List & Manage</div>
                  <div className="text-[12px] mt-1 text-[#6b7c60]">admin@gharjagga.com · admin123</div>
                </button>
              </div>

              <div className="border rounded-[14px] p-4 bg-[#fbfaf4]">
                <div className="text-[13px] font-[700] mb-2 text-[#2a3b21]">Quick email login</div>
                <input placeholder="Email" defaultValue="user@gharjagga.com" className="w-full border border-[#d9dac8] rounded-[11px] px-3 py-[10px] mb-2 text-[14px] bg-white"/>
                <input placeholder="Password" type="password" defaultValue="user123" className="w-full border border-[#d9dac8] rounded-[11px] px-3 py-[10px] mb-3 text-[14px] bg-white"/>
                <div className="flex gap-2">
                  <button onClick={()=>doLogin('user')} className="flex-1 bg-[#256f19] text-white py-[11px] rounded-[12px] font-[750]">Login as User</button>
                  <button onClick={()=>doLogin('admin')} className="px-4 py-[11px] rounded-[12px] border border-[#cfd7be] font-[680] text-[#244618]">Admin</button>
                </div>
              </div>

              <div className="text-[12.5px] text-[#6b7c5f] leading-relaxed">
                User can: ❤️ like properties, 🔖 save collections, 🏠 enlist own property, 📩 send inquiries, 📊 EMI calculator. <br/>
                Admin can: ➕ add/edit listings, ✅ approve submissions, 📈 analytics, 💬 manage inquiries.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      <div id="gj-toast" className="fixed bottom-6 right-6 z-[65] bg-[#132110] text-[#eaffcf] px-[16px] py-[12px] rounded-[14px] shadow-xl text-[13.5px] font-[650] transition-all duration-300 opacity-0 translate-y-3">saved</div>
    </div>
  )
}

/* ---------------- Property Card ---------------- */
function PropertyCard({p, liked, saved, onLike, onSave, onOpen, onCompare, compareActive}:{
  p: Property,
  liked: boolean,
  saved: boolean,
  onLike: (e:React.MouseEvent)=>void,
  onSave: (e:React.MouseEvent)=>void,
  onOpen: ()=>void,
  onCompare: ()=>void,
  compareActive: boolean
}){
  return (
    <div className="bg-white rounded-[26px] border border-[#e4e1cf] overflow-hidden shadow-[0_8px_30px_rgba(43,51,24,.06)] hover:shadow-[0_16px_45px_rgba(43,51,24,.11)] transition-all group cursor-pointer flex flex-col">
      <div className="relative" onClick={onOpen}>
        <img src={p.images[0]} alt={p.title} className="w-full h-[220px] object-cover group-hover:scale-[1.018] transition-transform duration-500"/>
        <div className="absolute top-3 left-3 flex gap-[7px] flex-wrap">
          <span className={`px-[11px] py-[5.5px] rounded-full text-[11.5px] font-[800] shadow-sm ${p.listing==='for_sale' ? 'bg-[#1d4f15] text-white' : 'bg-[#f5c74b] text-[#3a2d00]'}`}>
            {p.listing==='for_sale' ? 'For Sale' : 'For Rent'}
          </span>
          {p.featured && <span className="px-[10px] py-[5.5px] rounded-full text-[11.5px] font-[780] bg-white/95 text-[#b04e0b] shadow-sm">★ Featured</span>}
        </div>
        <div className="absolute top-3 right-3 flex flex-col gap-[8px]">
          <button onClick={onLike} className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur bg-white/92 shadow ${liked ? 'text-[#e63e2e]' : 'text-[#3b4732]'}`}>
            <Heart className={`w-[16px] h-[16px] ${liked ? 'fill-[#e63e2e]' : ''}`}/>
          </button>
          <button onClick={onSave} className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur bg-white/92 shadow ${saved ? 'text-[#218c34]' : 'text-[#3b4732]'}`}>
            <Bookmark className={`w-[15px] h-[15px] ${saved ? 'fill-[#218c34]' : ''}`}/>
          </button>
        </div>
        {p.verified && (
          <div className="absolute bottom-3 left-3 bg-white/96 rounded-full px-[11px] py-[5px] text-[11.5px] font-[760] text-[#18712c] flex items-center gap-1 shadow">
            <ShieldCheck className="w-3.5 h-3.5"/> Verified
          </div>
        )}
        <div className="absolute bottom-3 right-3 bg-[#111b0f]/82 text-[#eaffcf] px-[10px] py-[5px] rounded-full text-[11.5px] font-[650] flex items-center gap-1">
          <Eye className="w-3 h-3"/> {p.views.toLocaleString()}
        </div>
      </div>

      <div className="px-[18px] pt-[15px] pb-[16px] flex-1 flex flex-col" onClick={onOpen}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[11.8px] font-[740] text-[#58843b] uppercase tracking-wide">{typeLabelEn[p.type]} • {p.area} {p.areaUnit}</div>
            <div className="text-[17.6px] font-[810] text-[#162012] leading-tight mt-[4px]">{p.title}</div>
            <div className="text-[12.8px] np text-[#5a6f4b]">{p.titleNp}</div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[20px] font-[850] text-[#15200d] leading-tight">{formatNpr(p.priceNpr)}</div>
            <div className="text-[11.6px] text-[#6a7a59]">{p.listing==='for_rent' ? '/ month' : p.pricePerUnit}</div>
          </div>
        </div>

        <div className="flex items-center gap-[5px] text-[13px] text-[#415238] mt-[10px]">
          <MapPin className="w-[14px] h-[14px] text-[#7b9b61]"/>
          <span className="truncate">{p.location}</span>
          <span className="text-[#9aa98c]">• {p.ward}</span>
        </div>

        <div className="flex flex-wrap gap-[14px] text-[12.7px] text-[#3c4a32] mt-[12px] font-[620]">
          {p.bedrooms && <span className="flex items-center gap-1"><BedDouble className="w-[14px] h-[14px]"/>{p.bedrooms} bed</span>}
          {p.bathrooms && <span className="flex items-center gap-1"><Bath className="w-[14px] h-[14px]"/>{p.bathrooms} bath</span>}
          <span className="flex items-center gap-1"><Ruler className="w-[13px] h-[13px]"/>{p.area} {p.areaUnit}</span>
          <span className="flex items-center gap-1"><Trees className="w-[13px] h-[13px]"/>{p.facing}</span>
        </div>

        <div className="flex flex-wrap gap-[7px] mt-[12px]">
          {p.features.slice(0,3).map(f=>(
            <span key={f} className="text-[11.4px] bg-[#f4f6ee] border border-[#e2e6d5] text-[#3e4e33] px-[9px] py-[4.5px] rounded-full">{f}</span>
          ))}
          {p.features.length>3 && <span className="text-[11.4px] text-[#748464]">+{p.features.length-3}</span>}
        </div>

        <div className="mt-auto pt-[14px] flex items-center justify-between">
          <div className="flex items-center gap-[9px] text-[12.8px]">
            <div className="w-[32px] h-[32px] rounded-[10px] bg-[#e9f0da] flex items-center justify-center text-[11.5px] font-[800] text-[#2a6b18]">{p.agent.avatar}</div>
            <div className="leading-tight">
              <div className="font-[700] text-[#1d2a15]">{p.agent.name}</div>
              <div className="text-[11.5px] text-[#637658] flex items-center gap-1">
                Agent {p.agent.verified && <CheckCircle2 className="w-3 h-3 text-emerald-600"/>}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-[7px]">
            <button onClick={(e)=>{e.stopPropagation(); onCompare()}} className={`text-[11.6px] px-[10px] py-[6px] rounded-[10px] border font-[680] ${compareActive ? 'bg-[#e6f8cd] border-[#b9e083] text-[#2d5e16]':'border-[#d7dbc9] text-[#3f5135] bg-white'}`}>Compare</button>
            <button onClick={onOpen} className="text-[12.4px] font-[750] text-[#226b16]">Details →</button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Property Modal ---------------- */
function PropertyModal({p, onClose, liked, saved, onLike, onSave, onInquiry}:{
  p: Property, onClose:()=>void, liked:boolean, saved:boolean, onLike:()=>void, onSave:()=>void,
  onInquiry:(msg:string, name:string, phone:string)=>void
}){
  const [imgIdx, setImgIdx] = useState(0)
  const [inMsg,setInMsg] = useState('Hello, I am interested in this property. Is it still available for site visit?')
  const [inName,setInName] = useState('')
  const [inPhone,setInPhone] = useState('')
  const [emiLoan,setEmiLoan] = useState(Math.round(p.priceNpr*0.65))
  const [emiYears,setEmiYears] = useState(15)
  const rate = 0.11/12
  const n = emiYears*12
  const emi = Math.round(emiLoan * rate * Math.pow(1+rate,n) / (Math.pow(1+rate,n)-1))

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto">
      <div className="absolute inset-0 bg-[#0c1508]/70 backdrop-blur-[2px]" onClick={onClose}/>
      <div className="relative max-w-[1140px] mx-auto my-6 bg-[#fdfbf5] rounded-[28px] overflow-hidden shadow-2xl border border-[#e6e2cf]">
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[#ece8d7] sticky top-0 bg-[#fdfbf5] z-10">
          <div className="flex items-center gap-3">
            <div className="text-[11.5px] font-[740] px-[10px] py-[5px] bg-[#e9f5db] text-[#2c6b19] rounded-full">{typeLabelEn[p.type]}</div>
            <div className="text-[11.5px] text-[#64755a]">{p.location}</div>
          </div>
          <div className="flex items-center gap-[10px]">
            <button onClick={onLike} className={`flex items-center gap-1.5 px-[12px] py-[7px] rounded-[11px] border text-[13px] font-[680] ${liked ? 'border-[#f4b9b2] bg-[#fff3f1] text-[#d93321]':'border-[#d9dbcc] bg-white text-[#33412a]'}`}><Heart className={`w-4 h-4 ${liked ? 'fill-[#d93321]':''}`}/> {liked?'Liked':'Like'}</button>
            <button onClick={onSave} className={`flex items-center gap-1.5 px-[12px] py-[7px] rounded-[11px] border text-[13px] font-[680] ${saved ? 'border-[#bce5b3] bg-[#f2fff0] text-[#1e7a2a]':'border-[#d9dbcc] bg-white text-[#33412a]'}`}><Bookmark className={`w-4 h-4 ${saved ? 'fill-[#1e7a2a]':''}`}/> Save</button>
            <button className="p-[8px] rounded-[11px] border border-[#d9dbcc] bg-white"><Share2 className="w-4 h-4"/></button>
            <button onClick={onClose} className="p-[8px] rounded-[11px] bg-[#f4f1e4] hover:bg-[#eae6d4]"><X className="w-5 h-5"/></button>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.62fr_1fr]">
          {/* left */}
          <div className="p-5 sm:p-7">
            <div className="relative rounded-[22px] overflow-hidden">
              <img src={p.images[imgIdx]} className="w-full h-[360px] sm:h-[430px] object-cover"/>
              <div className="absolute bottom-3 left-3 right-3 flex gap-2 overflow-x-auto">
                {p.images.map((im,i)=>(
                  <button key={i} onClick={()=>setImgIdx(i)} className={`w-[92px] h-[64px] rounded-[12px] overflow-hidden border-[2.5px] shrink-0 ${i===imgIdx?'border-[#82d35d]':'border-white/80'}`}>
                    <img src={im} className="w-full h-full object-cover"/>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-[26px] sm:text-[30px] font-[820] tracking-[-0.017em] text-[#172111]">{p.title}</h2>
                <div className="np text-[14.6px] text-[#5a6d4a] mt-1">{p.titleNp}</div>
                <div className="flex items-center gap-2 text-[13.4px] text-[#44553a] mt-2"><MapPin className="w-4 h-4"/>{p.location} • {p.tol} • {p.ward}</div>
              </div>
              <div className="text-right">
                <div className="text-[28px] sm:text-[32px] font-[860] text-[#12230c]">{formatNpr(p.priceNpr)}</div>
                <div className="text-[12.8px] text-[#64775a]">{p.pricePerUnit} • {p.listing==='for_rent' ? 'Monthly rent' : 'Negotiable'}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
              {[
                ['Area', `${p.area} ${p.areaUnit}`],
                ['Facing', p.facing||'—'],
                ['Road', p.roadAccess],
                ['Built', p.yearBuilt? String(p.yearBuilt): '—'],
                ...(p.bedrooms ? [['Bedrooms', String(p.bedrooms)]]: []),
                ...(p.bathrooms ? [['Bathrooms', String(p.bathrooms)]]: []),
                ['Floors', p.floors? String(p.floors): '—'],
                ['Parking', p.parking!==undefined ? `${p.parking} car` : '—']
              ].map(([k,v])=>(
                <div key={k} className="bg-white border border-[#e7e3ce] rounded-[16px] px-4 py-[13px]">
                  <div className="text-[11px] text-[#70815f] uppercase tracking-wide font-[700]">{k}</div>
                  <div className="text-[15px] font-[760] text-[#172011]">{v}</div>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <h3 className="text-[18px] font-[790] mb-2">Description</h3>
              <p className="text-[14.7px] leading-relaxed text-[#384832]">{p.description}</p>
              <p className="np text-[13.8px] text-[#56674e] mt-2">{p.descriptionNp}</p>
            </div>

            <div className="mt-6">
              <h3 className="text-[16.5px] font-[780] mb-3">Amenities & Features</h3>
              <div className="flex flex-wrap gap-[9px]">
                {p.features.map(f=>(
                  <span key={f} className="px-[13px] py-[8px] rounded-full border border-[#dbe2c9] bg-[#f7f9f1] text-[13px] font-[610] text-[#324128]">{f}</span>
                ))}
              </div>
            </div>

            <div className="mt-7 bg-[#f7f5ea] border border-[#e6e1c7] rounded-[18px] p-4">
              <div className="font-[760] text-[#1d2c14] mb-2 flex items-center gap-2"><Calculator className="w-4 h-4"/> EMI / Home Loan Calculator</div>
              <div className="grid sm:grid-cols-3 gap-4 text-[13px]">
                <div>
                  <div className="text-[#5a6b4d] mb-1">Loan amount</div>
                  <input type="number" value={emiLoan} onChange={e=>setEmiLoan(+e.target.value||0)} className="w-full border border-[#d9d7c4] rounded-[11px] px-3 py-[9px] bg-white"/>
                </div>
                <div>
                  <div className="text-[#5a6b4d] mb-1">Tenure (years)</div>
                  <input type="range" min={5} max={25} value={emiYears} onChange={e=>setEmiYears(+e.target.value)} className="w-full accent-[#2b7a1a]"/>
                  <div className="font-[700]">{emiYears} yrs @ 11% p.a.</div>
                </div>
                <div className="bg-white rounded-[12px] border border-[#e1ddc6] px-3 py-[9px]">
                  <div className="text-[11.5px] text-[#6a7a5d]">Monthly EMI</div>
                  <div className="text-[20px] font-[840]">रू {emi.toLocaleString('en-IN')}</div>
                </div>
              </div>
            </div>
          </div>

          {/* right */}
          <div className="border-t lg:border-t-0 lg:border-l border-[#ece6cf] bg-[#fbfaf4] p-5 sm:p-7">
            <div className="bg-white border border-[#e5e1ca] rounded-[20px] p-[18px]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-[14px] bg-[#e4f1d1] flex items-center justify-center font-[800] text-[#2a6a18]">{p.agent.avatar}</div>
                <div>
                  <div className="font-[770] text-[#1c2814]">{p.agent.name}</div>
                  <div className="text-[12.6px] text-[#607457] flex items-center gap-1">Verified agent {p.agent.verified && <CheckCircle2 className="w-[13px] h-[13px] text-emerald-600"/>}</div>
                </div>
                <div className="ml-auto text-[11.5px] text-amber-700 flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400"/>4.8</div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                <a href={`tel:${p.agent.phone}`} className="flex items-center justify-center gap-1.5 py-[10px] rounded-[12px] bg-[#1f5f16] text-white text-[13.5px] font-[720]"><Phone className="w-4 h-4"/> Call</a>
                <a href={`https://wa.me/${p.agent.phone.replace(/\D/g,'')}`} target="_blank" className="flex items-center justify-center gap-1.5 py-[10px] rounded-[12px] border border-[#c9d6ba] text-[#204a15] bg-white text-[13.5px] font-[700]"><MessageCircle className="w-4 h-4"/> WhatsApp</a>
              </div>
            </div>

            <div className="mt-[18px] bg-white border border-[#e5e1ca] rounded-[20px] p-[18px]">
              <div className="font-[770] text-[#1b2615] mb-3">Send inquiry</div>
              <input value={inName} onChange={e=>setInName(e.target.value)} placeholder="Your name" className="w-full border border-[#d9d6c2] rounded-[11px] px-3 py-[10px] mb-2 text-[13.8px]"/>
              <input value={inPhone} onChange={e=>setInPhone(e.target.value)} placeholder="Phone / WhatsApp" className="w-full border border-[#d9d6c2] rounded-[11px] px-3 py-[10px] mb-2 text-[13.8px]"/>
              <textarea value={inMsg} onChange={e=>setInMsg(e.target.value)} rows={4} className="w-full border border-[#d9d6c2] rounded-[11px] px-3 py-[10px] text-[13.7px] mb-[10px]"/>
              <button onClick={()=> onInquiry(inMsg, inName, inPhone)} className="w-full bg-[#24661a] text-white py-[11px] rounded-[12px] font-[750] text-[14px]">Send to Agent</button>
              <div className="text-[11.7px] text-[#6a7b5d] mt-2">Avg response: 23 minutes • 100% free</div>
            </div>

            <div className="mt-[18px] bg-[#f5f3e4] border border-[#e1ddc5] rounded-[18px] p-[16px] text-[13.2px] text-[#42533a] leading-relaxed">
              <div className="font-[750] text-[#1a2513] mb-1">Why Ghar Jagga Birtamode?</div>
              • Lalpurja & map check at मालपोत <br/>
              • Bank valuation & loan facilitation <br/>
              • Free drone photos & 360 tour <br/>
              • Legal paper assistance
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- User Dashboard ---------------- */
function UserPanel({ user, properties, setProperties, likedIds, savedIds, onOpenProperty, toast }:{
  user: AuthUser, properties: Property[], setProperties: (fn:any)=>void,
  likedIds:string[], savedIds:string[], onOpenProperty:(p:Property)=>void,
  toast: (m:string)=>void
}){
  const [tab,setTab] = useState<'overview'|'saved'|'liked'|'mine'|'enlist'>('overview')
  const likedProps = properties.filter(p=> likedIds.includes(p.id))
  const savedProps = properties.filter(p=> savedIds.includes(p.id))
  const myListings: Property[] = properties.filter(p=> p.agent.name===user.name || p.agent.phone===user.phone)

  // enlist form state
  const [eTitle,setETitle] = useState('')
  const [eType,setEType] = useState<PropertyType>('ghar')
  const [ePrice,setEPrice] = useState('')
  const [eArea,setEArea] = useState('')
  const [eAreaUnit,setEAreaUnit] = useState<'dhur'|'kattha'|'aana'|'sqft'>('dhur')
  const [eLoc,setELoc] = useState('Mukti Chowk, Birtamode')
  const [eDesc,setEDesc] = useState('')

  const submitEnlist = () => {
    if(!eTitle || !ePrice){ toast('Fill title & price'); return }
    const newProp: Property = {
      id: 'gj-'+Math.floor(Math.random()*9000+2000),
      title: eTitle,
      titleNp: eTitle,
      type: eType,
      listing: 'for_sale',
      priceNpr: parseInt(ePrice)||0,
      pricePerUnit: formatNprShort(parseInt(ePrice)||0),
      area: parseFloat(eArea)||5,
      areaUnit: eAreaUnit,
      bedrooms: eType==='ghar'?3:undefined,
      bathrooms: eType==='ghar'?2:undefined,
      location: eLoc,
      ward: 'Ward -',
      tol: 'User listed',
      roadAccess: '—',
      images: ['https://images.pexels.com/photos/7031405/pexels-photo-7031405.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100'],
      features: ['User Enlisted','Pending Review'],
      description: eDesc || 'User submitted listing awaiting admin approval.',
      descriptionNp: 'प्रयोगकर्ताले सूचीबद्ध गर्नुभएको।',
      agent: { name: user.name, phone: user.phone||'', avatar: user.avatar, verified:false },
      verified:false,
      featured:false,
      likes:0,
      views:0,
      createdAt: new Date().toISOString().slice(0,10),
      approval:'pending',
      lat:26.641,lng:87.999
    }
    setProperties((ps:Property[]) => [newProp, ...ps])
    toast('Enlist submitted • Pending admin approval ✔️')
    setETitle(''); setEPrice(''); setEArea(''); setEDesc('')
    setTab('mine')
  }

  return (
    <div className="grid lg:grid-cols-[260px_1fr] gap-7">
      <aside className="bg-white border border-[#e4e1cd] rounded-[24px] p-[18px] h-fit sticky top-[92px]">
        <div className="flex items-center gap-3 pb-4 border-b border-[#efe9cf]">
          <div className="w-12 h-12 rounded-[15px] bg-[#dff0c8] flex items-center justify-center font-[800] text-[#276819]">{user.avatar}</div>
          <div>
            <div className="font-[780] text-[#1b2914]">{user.name}</div>
            <div className="text-[12.5px] text-[#6a7b5b]">{user.email}</div>
          </div>
        </div>
        <nav className="mt-4 space-y-[6px] text-[14.5px]">
          {[
            ['overview','Overview','LayoutDashboard'],
            ['saved','Saved','Bookmark'],
            ['liked','Liked','Heart'],
            ['mine','My Listings','Building2'],
            ['enlist','Enlist Property','Plus'],
          ].map(([k,label])=>(
            <button key={k} onClick={()=>setTab(k as any)} className={`w-full text-left px-[13px] py-[11px] rounded-[13px] font-[630] transition ${tab===k ? 'bg-[#1f5b16] text-white':'hover:bg-[#f4f5ee] text-[#2e3e26]'}`}>{label}</button>
          ))}
        </nav>
        <div className="mt-4 text-[12.6px] text-[#6a7b5f] bg-[#f8f8ef] rounded-[14px] p-3 border border-[#ece7cf]">
          Like ❤️ & Save 🔖 properties. Enlist your own ghar/jagga free.
        </div>
      </aside>

      <div>
        {tab==='overview' && (
          <div className="space-y-6">
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                ['Saved', savedProps.length, 'Bookmark'],
                ['Liked', likedProps.length, 'Heart'],
                ['Inquiries', 2, 'MessageSquare'],
              ].map(([label,val])=>(
                <div key={label as string} className="bg-white border border-[#e3e1cb] rounded-[22px] px-5 py-5">
                  <div className="text-[12.5px] text-[#6a7b5d]">{label}</div>
                  <div className="text-[30px] font-[830] text-[#15200d]">{val as number}</div>
                </div>
              ))}
            </div>
            <div className="bg-white border border-[#e3e1cb] rounded-[22px] p-5">
              <div className="font-[760] text-[16px] mb-3">Continue browsing</div>
              {savedProps.slice(0,2).length===0 ? <div className="text-[13.6px] text-[#6b7c5f]">No saved properties yet — hit the 🔖 icon on any listing.</div> :
                <div className="grid md:grid-cols-2 gap-4">
                  {savedProps.slice(0,2).map(p=>(
                    <button key={p.id} onClick={()=>onOpenProperty(p)} className="text-left border border-[#e6e4d0] rounded-[16px] overflow-hidden hover:shadow-md">
                      <img src={p.images[0]} className="w-full h-[140px] object-cover"/>
                      <div className="px-3 py-[10px]">
                        <div className="font-[740] text-[#192410]">{p.title}</div>
                        <div className="text-[13px] text-[#5a6d4a]">{formatNpr(p.priceNpr)} • {p.location}</div>
                      </div>
                    </button>
                  ))}
                </div>}
            </div>
          </div>
        )}

        {tab==='saved' && (
          <div>
            <h2 className="text-[22px] font-[810] mb-4">Saved collection ({savedProps.length})</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {savedProps.map(p=>(
                <div key={p.id} className="bg-white border border-[#e2e0c9] rounded-[18px] overflow-hidden">
                  <img src={p.images[0]} className="w-full h-[160px] object-cover"/>
                  <div className="p-4">
                    <div className="font-[750]">{p.title}</div>
                    <div className="text-[13.5px] text-[#5a6d4a]">{formatNpr(p.priceNpr)}</div>
                    <button onClick={()=>onOpenProperty(p)} className="mt-2 text-[13px] font-[700] text-emerald-700">Open →</button>
                  </div>
                </div>
              ))}
              {savedProps.length===0 && <div className="text-[#6a7b5f]">No saved yet.</div>}
            </div>
          </div>
        )}

        {tab==='liked' && (
          <div>
            <h2 className="text-[22px] font-[810] mb-4">Liked properties ({likedProps.length})</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {likedProps.map(p=>(
                <div key={p.id} className="bg-white border border-[#e2e0c9] rounded-[18px] overflow-hidden">
                  <img src={p.images[0]} className="w-full h-[160px] object-cover"/>
                  <div className="p-4">
                    <div className="font-[750]">{p.title}</div>
                    <div className="text-[13.5px] text-[#5a6d4a]">{formatNpr(p.priceNpr)}</div>
                    <button onClick={()=>onOpenProperty(p)} className="mt-2 text-[13px] font-[700] text-emerald-700">Open →</button>
                  </div>
                </div>
              ))}
              {likedProps.length===0 && <div className="text-[#6a7b5f]">Tap the heart icon to like.</div>}
            </div>
          </div>
        )}

        {tab==='mine' && (
          <div>
            <h2 className="text-[22px] font-[810] mb-4">My Enlisted Properties ({myListings.length})</h2>
            {myListings.length===0 ? (
              <div className="bg-white border border-[#e3e1cb] rounded-[22px] p-6 text-[14px] text-[#5b6c4d]">
                You haven’t enlisted any property yet. Use “Enlist Property” tab.
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {myListings.map(p=>(
                  <div key={p.id} className="bg-white border border-[#e2e0c9] rounded-[18px] overflow-hidden">
                    <img src={p.images[0]} className="w-full h-[150px] object-cover"/>
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="font-[740] text-[#192410]">{p.title}</div>
                        <span className={`text-[11px] px-2 py-[3px] rounded-full font-[700] ${p.approval==='approved' ? 'bg-emerald-50 text-emerald-700' : p.approval==='pending' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'}`}>{p.approval}</span>
                      </div>
                      <div className="text-[13.5px] text-[#5a6d4a] mt-1">{formatNpr(p.priceNpr)} • {p.location}</div>
                      <button onClick={()=>onOpenProperty(p)} className="mt-2 text-[13px] font-[700] text-emerald-700">View →</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab==='enlist' && (
          <div className="bg-white border border-[#e3e1cb] rounded-[24px] p-6">
            <div className="text-[20px] font-[810] text-[#16200e]">Enlist your Ghar / Jagga — FREE</div>
            <div className="text-[13.5px] text-[#5d6f4f] mb-5">Admin will verify in 4–6 hours. 0% commission direct buyer connect.</div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-[12.5px] font-[700] text-[#4b5d3d]">Property Title *</label>
                <input value={eTitle} onChange={e=>setETitle(e.target.value)} placeholder="e.g. 4BHK House Mukti Chowk" className="w-full mt-1 border border-[#d6d7c8] rounded-[12px] px-3 py-[10px] text-[14px]"/>
              </div>
              <div>
                <label className="text-[12.5px] font-[700] text-[#4b5d3d]">Type</label>
                <select value={eType} onChange={e=>setEType(e.target.value as any)} className="w-full mt-1 border border-[#d6d7c8] rounded-[12px] px-3 py-[10px] text-[14px]">
                  <option value="ghar">House / Ghar</option>
                  <option value="jagga">Land / Jagga</option>
                  <option value="flat">Flat / Apartment</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>
              <div>
                <label className="text-[12.5px] font-[700] text-[#4b5d3d]">Asking Price (NPR) *</label>
                <input value={ePrice} onChange={e=>setEPrice(e.target.value)} type="number" placeholder="18500000" className="w-full mt-1 border border-[#d6d7c8] rounded-[12px] px-3 py-[10px] text-[14px]"/>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[12.5px] font-[700] text-[#4b5d3d]">Area</label>
                  <input value={eArea} onChange={e=>setEArea(e.target.value)} placeholder="8" className="w-full mt-1 border border-[#d6d7c8] rounded-[12px] px-3 py-[10px] text-[14px]"/>
                </div>
                <div>
                  <label className="text-[12.5px] font-[700] text-[#4b5d3d]">Unit</label>
                  <select value={eAreaUnit} onChange={e=>setEAreaUnit(e.target.value as any)} className="w-full mt-1 border border-[#d6d7c8] rounded-[12px] px-3 py-[10px] text-[14px]">
                    <option value="dhur">dhur</option>
                    <option value="kattha">kattha</option>
                    <option value="aana">aana</option>
                    <option value="sqft">sqft</option>
                  </select>
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="text-[12.5px] font-[700] text-[#4b5d3d]">Location</label>
                <input value={eLoc} onChange={e=>setELoc(e.target.value)} className="w-full mt-1 border border-[#d6d7c8] rounded-[12px] px-3 py-[10px] text-[14px]"/>
              </div>
              <div className="md:col-span-2">
                <label className="text-[12.5px] font-[700] text-[#4b5d3d]">Description</label>
                <textarea value={eDesc} onChange={e=>setEDesc(e.target.value)} rows={3} placeholder="Road access, facing, year built, nearby landmarks…" className="w-full mt-1 border border-[#d6d7c8] rounded-[12px] px-3 py-[10px] text-[14px]"/>
              </div>
            </div>
            <button onClick={submitEnlist} className="mt-5 bg-[#24671a] text-white px-6 py-[12px] rounded-[13px] font-[760]">Submit for Review →</button>
            <div className="text-[12.6px] text-[#5f7051] mt-3">✔ Free photoshoot • ✔ Lalpurja check • ✔ WhatsApp leads directly to you</div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ---------------- Admin Dashboard ---------------- */
function AdminPanel({ properties, setProperties, inquiries, setInquiries, toast }:{
  properties: Property[],
  setProperties: React.Dispatch<React.SetStateAction<Property[]>>,
  inquiries: Inquiry[],
  setInquiries: React.Dispatch<React.SetStateAction<Inquiry[]>>,
  toast: (m:string)=>void
}){
  const [atab, setAtab] = useState<'dash'|'listings'|'add'|'inquiries'>('dash')
  const pending = properties.filter(p=>p.approval==='pending')
  const approved = properties.filter(p=>p.approval==='approved')

  // add property form
  const [f,setF] = useState<Partial<Property>>({
    title:'',
    titleNp:'',
    type:'ghar',
    listing:'for_sale',
    priceNpr:15000000,
    area:7,
    areaUnit:'dhur',
    bedrooms:3,
    bathrooms:2,
    location:'Birtamode, Jhapa',
    ward:'Ward 4',
    tol:'',
    roadAccess:'16ft',
    facing:'East',
    description:'',
    descriptionNp:'',
  })
  // images for admin add
  const [adminImages, setAdminImages] = useState<string[]>([])
  const [imgUrlInput, setImgUrlInput] = useState('')
  const handleAdminFileUpload = (files: FileList | null) => {
    if(!files) return
    Array.from(files).slice(0, 8 - adminImages.length).forEach(file=>{
      const reader = new FileReader()
      reader.onload = e => {
        const result = e.target?.result as string
        if(result) setAdminImages(prev => [...prev, result])
      }
      reader.readAsDataURL(file)
    })
  }
  const addImageUrl = () => {
    const url = imgUrlInput.trim()
    if(!url) return
    if(adminImages.length >= 8){ toast('Max 8 photos'); return }
    setAdminImages(prev=> [...prev, url])
    setImgUrlInput('')
    toast('Photo added')
  }
  const removeAdminImage = (idx:number) => setAdminImages(prev => prev.filter((_,i)=>i!==idx))
  const moveImageToFront = (idx:number) => {
    setAdminImages(prev => {
      const copy=[...prev]
      const [item]=copy.splice(idx,1)
      copy.unshift(item)
      return copy
    })
  }

  const createProperty = ()=>{
    if(!f.title){ toast('Title required'); return }
    if(adminImages.length===0){ toast('Add at least 1 photo'); return }
    const np: Property = {
      id: 'gj-'+Date.now().toString().slice(-5),
      title: f.title!,
      titleNp: f.titleNp || f.title!,
      type: (f.type as PropertyType)||'ghar',
      listing: (f.listing as ListingStatus)||'for_sale',
      priceNpr: Number(f.priceNpr)||0,
      pricePerUnit: formatNprShort(Number(f.priceNpr)||0),
      area: Number(f.area)||0,
      areaUnit: (f.areaUnit as any)||'dhur',
      bedrooms: Number(f.bedrooms)||undefined,
      bathrooms: Number(f.bathrooms)||undefined,
      floors: Number(f.floors)|| undefined,
      facing: f.facing,
      location: f.location || 'Birtamode',
      ward: f.ward || 'Ward -',
      tol: f.tol || '—',
      roadAccess: f.roadAccess || '—',
      images: adminImages,
      features: (f as any).featuresInput ? String((f as any).featuresInput).split(',').map((s:string)=>s.trim()).filter(Boolean) : ['Admin Added','RCC','Parking'],
      description: f.description || 'Admin listed property.',
      descriptionNp: f.descriptionNp || 'एडमिन द्वारा सूचीबद्ध।',
      agent: { name:'GharJagga Admin', phone:'+977 9807940001', avatar:'GJ', verified:true },
      verified:true,
      featured:false,
      likes:0,
      views:0,
      createdAt: new Date().toISOString().slice(0,10),
      approval:'approved',
      lat:26.641, lng:87.999
    }
    setProperties(ps => [np, ...ps])
    toast('Property published ✅ with '+adminImages.length+' photos')
    setAdminImages([])
    setF({
      title:'',titleNp:'',type:'ghar',listing:'for_sale',priceNpr:15000000,
      area:7, areaUnit:'dhur', bedrooms:3, bathrooms:2,
      location:'Birtamode, Jhapa', ward:'Ward 4', tol:'', roadAccess:'16ft', facing:'East',
      description:'', descriptionNp:''
    })
    setAtab('listings')
  }

  const toggleApproval = (id:string)=>{
    setProperties(ps => ps.map(p=> p.id===id ? {...p, approval: p.approval==='approved' ? 'pending':'approved'} : p))
  }
  const removeProp = (id:string)=>{
    setProperties(ps => ps.filter(p=>p.id!==id))
    toast('Deleted')
  }

  return (
    <div className="grid lg:grid-cols-[250px_1fr] gap-7">
      <aside className="bg-[#141f12] text-[#d7ebc5] rounded-[26px] p-[18px] h-fit sticky top-[92px]">
        <div className="text-[12px] uppercase tracking-wider text-[#8eba6b] mb-2">Admin Console</div>
        <div className="text-[18px] font-[800] mb-4">घर जग्गा • Birtamode</div>
        <nav className="space-y-[6px] text-[14.2px]">
          {[
            ['dash','Dashboard'],
            ['listings','Listings'],
            ['add','Add Property'],
            ['inquiries','Inquiries'],
          ].map(([k,l])=>(
            <button key={k} onClick={()=>setAtab(k as any)} className={`w-full text-left px-[13px] py-[11px] rounded-[13px] transition ${atab===k ? 'bg-[#b8f56a] text-[#13260c] font-[760]':'text-[#cce9b2] hover:bg-white/6'}`}>{l}</button>
          ))}
        </nav>
        <div className="mt-6 text-[12.4px] text-[#9bcc7b] leading-relaxed">
          Pending approvals: <b className="text-[#eaffb7]">{pending.length}</b><br/>
          Total active: {approved.length}
        </div>
      </aside>

      <div>
        {atab==='dash' && (
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                ['Total Listings', properties.length, '+12 this month'],
                ['Approved', approved.length, 'Live'],
                ['Pending', pending.length, 'Needs review'],
                ['Inquiries', inquiries.length, '3 new'],
              ].map(([t,v,s])=>(
                <div key={t as string} className="bg-white border border-[#e2e0c9] rounded-[20px] px-5 py-5">
                  <div className="text-[12.5px] text-[#66775a]">{t}</div>
                  <div className="text-[30px] font-[830] text-[#172111]">{v as number}</div>
                  <div className="text-[12px] text-[#5c7a45]">{s}</div>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 bg-white border border-[#e2e0c9] rounded-[22px] p-5">
                <div className="font-[760] mb-3 text-[#1b2714]">Top performing listings</div>
                <div className="overflow-x-auto">
                  <table className="w-full text-[13.5px]">
                    <thead className="text-[#6a7b5d] text-[12.2px]">
                      <tr><th className="text-left py-2">Property</th><th>Views</th><th>Likes</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                      {properties.slice(0,5).sort((a,b)=>b.views-a.views).map(pr=>(
                        <tr key={pr.id} className="border-t border-[#efe9d3]">
                          <td className="py-[11px] font-[630] text-[#1c2815]">{pr.title.slice(0,38)}…</td>
                          <td className="text-center">{pr.views}</td>
                          <td className="text-center">{pr.likes}</td>
                          <td className="text-center"><span className={`px-[9px] py-[4px] rounded-full text-[11.5px] ${pr.approval==='approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{pr.approval}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="bg-white border border-[#e2e0c9] rounded-[22px] p-5">
                <div className="font-[760] mb-3">Pending approvals</div>
                {pending.length===0 ? <div className="text-[13.5px] text-[#6b7c5e]">All clear ✅</div> :
                  pending.map(p=>(
                    <div key={p.id} className="border border-[#ebe5c9] rounded-[14px] p-3 mb-3 text-[13px]">
                      <div className="font-[700]">{p.title}</div>
                      <div className="text-[12.5px] text-[#5e7052]">{formatNpr(p.priceNpr)} • {p.location}</div>
                      <div className="flex gap-2 mt-2">
                        <button onClick={()=>toggleApproval(p.id)} className="px-3 py-[6px] text-[12px] bg-emerald-600 text-white rounded-[9px] font-[700]">Approve</button>
                        <button onClick={()=>removeProp(p.id)} className="px-3 py-[6px] text-[12px] border rounded-[9px]">Reject</button>
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
        )}

        {atab==='listings' && (
          <div className="bg-white border border-[#e2e0c9] rounded-[24px] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#eee8cf] flex items-center justify-between">
              <div className="text-[18px] font-[800]">All Listings ({properties.length})</div>
              <button onClick={()=>setAtab('add')} className="bg-[#226a18] text-white px-4 py-[9px] rounded-[12px] text-[13.5px] font-[730] flex items-center gap-1"><Plus className="w-4 h-4"/> New listing</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[13.6px]">
                <thead className="bg-[#f9f8f0] text-[#617556] text-[12px]">
                  <tr>
                    <th className="text-left px-5 py-3">Property</th>
                    <th>Type</th>
                    <th>Price</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th className="pr-5">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map(pr=>(
                    <tr key={pr.id} className="border-t border-[#f0ebcf]">
                      <td className="px-5 py-[13px]">
                        <div className="font-[680] text-[#1b2615]">{pr.title}</div>
                        <div className="text-[11.8px] text-[#6b7b5b] np">{pr.titleNp}</div>
                      </td>
                      <td className="text-center">{typeLabelEn[pr.type]}</td>
                      <td className="text-center font-[660]">{formatNprShort(pr.priceNpr)}</td>
                      <td className="text-center text-[#4d5f40]">{pr.location.split(',')[0]}</td>
                      <td className="text-center">
                        <button onClick={()=>toggleApproval(pr.id)} className={`px-[10px] py-[4px] rounded-full text-[11.5px] font-[710] ${pr.approval==='approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                          {pr.approval}
                        </button>
                      </td>
                      <td className="pr-5">
                        <div className="flex gap-2 justify-end">
                          <button className="p-[7px] rounded-[8px] border border-[#d8d8c7] hover:bg-[#f7f7ee]" title="Edit"><Edit3 className="w-[14px] h-[14px]"/></button>
                          <button onClick={()=>removeProp(pr.id)} className="p-[7px] rounded-[8px] border border-[#ecc8c3] text-[#cf3a2b] hover:bg-[#fff1ef]" title="Delete"><Trash2 className="w-[14px] h-[14px]"/></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {atab==='add' && (
          <div className="bg-white border border-[#e2e0c9] rounded-[24px] p-6">
            <div className="flex items-start justify-between mb-1">
              <div>
                <div className="text-[21px] font-[820] text-[#17210f]">Add New Property</div>
                <div className="text-[13.3px] text-[#607454]">Admin quick publish • घर जग्गा बिर्तामोड • * required</div>
              </div>
              <div className="text-[12px] text-[#5d734b] bg-[#f5f7ec] px-3 py-[6px] rounded-full border border-[#dfe4cc]">{adminImages.length}/8 photos</div>
            </div>

            {/* IMAGE UPLOAD */}
            <div className="mt-5 mb-6 bg-[#faf9f2] border border-[#e8e4cc] rounded-[18px] p-4">
              <div className="text-[14.5px] font-[760] text-[#1c2a14] mb-3 flex items-center gap-2">
                📸 Property Photos <span className="text-[12px] font-[620] text-[#6a7b5a]">— drag & drop, upload, or paste URL • first = cover</span>
              </div>

              {/* Thumbnails grid */}
              {adminImages.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-4">
                  {adminImages.map((src, i)=>(
                    <div key={i} className="relative group rounded-[14px] overflow-hidden border-[2px] border-[#dfe2c8] bg-white">
                      <img src={src} alt={`p${i}`} className="w-full h-[86px] object-cover"/>
                      {i===0 && <div className="absolute top-[6px] left-[6px] bg-[#1d5d14] text-white text-[10.5px] px-[7px] py-[2px] rounded-full font-[750]">Cover</div>}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100">
                        {i!==0 && <button onClick={()=>moveImageToFront(i)} className="text-[10.5px] bg-white/95 px-[7px] py-[4px] rounded-[7px] font-[700]">Cover</button>}
                        <button onClick={()=>removeAdminImage(i)} className="text-[10.5px] bg-[#ffebe7] text-[#b82818] px-[7px] py-[4px] rounded-[7px] font-[700]">Remove</button>
                      </div>
                      <div className="absolute bottom-1 right-1 text-[9.5px] bg-black/60 text-white px-[5px] py-[1px] rounded">{i+1}</div>
                    </div>
                  ))}
                  {Array.from({length: Math.max(0, 4-adminImages.length)}).map((_,i)=>(
                    <div key={'ph-'+i} className="h-[86px] rounded-[14px] border-2 border-dashed border-[#d6d8c3] bg-[#fcfcf7] flex items-center justify-center text-[11px] text-[#8a9979]">empty</div>
                  ))}
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-4">
                {/* Upload box */}
                <label 
                  onDragOver={e=>{e.preventDefault()}}
                  onDrop={e=>{e.preventDefault(); handleAdminFileUpload(e.dataTransfer.files)}}
                  className="border-2 border-dashed border-[#c8d2af] rounded-[16px] bg-white px-4 py-5 text-center cursor-pointer hover:bg-[#fafdf5] transition block"
                >
                  <input type="file" accept="image/*" multiple className="hidden" onChange={e=>{handleAdminFileUpload(e.target.files); e.currentTarget.value=''}}/>
                  <div className="text-[15px] font-[740] text-[#25451a]">Click to upload / Drag & drop</div>
                  <div className="text-[12.5px] text-[#67785b] mt-1">JPG, PNG, WebP • up to 8 photos • auto preview</div>
                  <div className="text-[11.7px] text-[#859672] mt-2">Your device photos will be stored as Data URL (demo – perfect for GitHub pages)</div>
                </label>

                {/* URL add */}
                <div className="bg-white border border-[#dde2c7] rounded-[16px] p-[14px]">
                  <div className="text-[12.8px] font-[700] text-[#3b4f2f] mb-2">Add photo by URL</div>
                  <div className="flex gap-2">
                    <input 
                      value={imgUrlInput}
                      onChange={e=>setImgUrlInput(e.target.value)}
                      onKeyDown={e=> e.key==='Enter' && (e.preventDefault(), addImageUrl())}
                      placeholder="https://images.pexels.com/…"
                      className="flex-1 border border-[#d5d8c4] rounded-[11px] px-3 py-[10px] text-[13.5px] bg-[#fdfdf9]"
                    />
                    <button onClick={addImageUrl} className="px-[15px] py-[10px] rounded-[11px] bg-[#1f5e15] text-white text-[13.5px] font-[720]">Add</button>
                  </div>
                  <div className="flex flex-wrap gap-[7px] mt-3 text-[11.6px]">
                    {[
                      'https://images.pexels.com/photos/8134821/pexels-photo-8134821.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
                      'https://images.pexels.com/photos/8082328/pexels-photo-8082328.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
                      'https://images.pexels.com/photos/7031412/pexels-photo-7031412.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1100',
                    ].map((u,i)=>(
                      <button key={i} onClick={()=>{ setImgUrlInput(u); setTimeout(addImageUrl, 40)}} className="px-[9px] py-[4px] rounded-full bg-[#f2f5e8] border border-[#dde3c6] text-[#3b5529] hover:bg-[#e8f1d3]">Sample {i+1}</button>
                    ))}
                  </div>
                  <div className="text-[11.4px] text-[#758868] mt-2">Tip: right-click any property image → copy image address → paste here.</div>
                </div>
              </div>
            </div>

            {/* FORM FIELDS */}
            <div className="grid md:grid-cols-3 gap-4 text-[14px]">
              {[
                ['Title *','title','text'],
                ['Title Nepali','titleNp','text'],
                ['Type','type','select'],
                ['Listing','listing','select'],
                ['Price NPR *','priceNpr','number'],
                ['Area','area','number'],
                ['Area Unit','areaUnit','select'],
                ['Bedrooms','bedrooms','number'],
                ['Bathrooms','bathrooms','number'],
                ['Floors','floors','number'],
                ['Facing','facing','text'],
                ['Location *','location','text'],
                ['Ward','ward','text'],
                ['Tol / Road','tol','text'],
                ['Road Access','roadAccess','text'],
                ['Year Built','yearBuilt','number'],
              ].map(([label,key,typ])=>{
                const val = (f as any)[key] ?? ''
                return (
                  <div key={key as string}>
                    <div className="text-[12px] font-[700] text-[#4b5a3c] mb-1">{label}</div>
                    {typ==='select' ? (
                      <select value={val} onChange={e=> setF({...f, [key]: e.target.value})} className="w-full border border-[#d6d9c6] rounded-[11px] px-3 py-[10px] bg-white">
                        {key==='type' && ['ghar','jagga','flat','commercial'].map(o=> <option key={o} value={o}>{o}</option>)}
                        {key==='listing' && ['for_sale','for_rent'].map(o=> <option key={o} value={o}>{o}</option>)}
                        {key==='areaUnit' && ['dhur','kattha','aana','sqft'].map(o=> <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input type={typ as string} value={val} onChange={e=> setF({...f, [key]: typ==='number'? Number(e.target.value): e.target.value})} className="w-full border border-[#d6d9c6] rounded-[11px] px-3 py-[10px] bg-white" placeholder={label as string}/>
                    )}
                  </div>
                )
              })}
              <div className="md:col-span-3">
                <div className="text-[12px] font-[700] text-[#4b5a3c] mb-1">Features (comma separated)</div>
                <input 
                  value={(f as any).featuresInput||''}
                  onChange={e=> setF({...f, featuresInput: e.target.value} as any)}
                  placeholder="Modular Kitchen, Parking, Garden, Solar Backup"
                  className="w-full border border-[#d6d9c6] rounded-[11px] px-3 py-[10px] bg-white"
                />
              </div>
              <div className="md:col-span-3">
                <div className="text-[12px] font-[700] text-[#4b5a3c] mb-1">Description</div>
                <textarea value={f.description||''} onChange={e=>setF({...f, description:e.target.value})} rows={3} className="w-full border border-[#d6d9c6] rounded-[11px] px-3 py-[10px] bg-white" placeholder="Clear details helps sell 3x faster… highway distance, school nearby, etc."/>
              </div>
              <div className="md:col-span-3">
                <div className="text-[12px] font-[700] text-[#4b5a3c] mb-1">Description Nepali</div>
                <textarea value={f.descriptionNp||''} onChange={e=>setF({...f, descriptionNp:e.target.value})} rows={2} className="w-full border border-[#d6d9c6] rounded-[11px] px-3 py-[10px] bg-white np" placeholder="नेपालीमा विवरण…"/>
              </div>
            </div>

            {/* preview */}
            {adminImages.length>0 && (
              <div className="mt-5 p-4 rounded-[16px] bg-[#f7f9f1] border border-[#dee4c7]">
                <div className="text-[13px] font-[730] text-[#2d4220] mb-2">Listing preview</div>
                <div className="flex gap-3 items-center text-[13px] text-[#3d4f30]">
                  <img src={adminImages[0]} className="w-20 h-[56px] object-cover rounded-[10px] border border-[#d9dec4]"/>
                  <div>
                    <div className="font-[750]">{f.title || 'Untitled Property'}</div>
                    <div>{f.location || 'Birtamode'} • {formatNpr(Number(f.priceNpr)||0)} • {f.area} {f.areaUnit}</div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3 mt-6">
              <button onClick={createProperty} disabled={adminImages.length===0} className={`px-6 py-[12px] rounded-[13px] font-[760] ${adminImages.length===0 ? 'bg-[#c6d2b6] text-[#5a6d4a] cursor-not-allowed' : 'bg-[#24681a] text-white hover:bg-[#1d5515]'}`}>Publish Listing ({adminImages.length} photos)</button>
              <button onClick={()=>{ setAdminImages([]); setAtab('listings')}} className="px-5 py-[12px] rounded-[13px] border font-[650] border-[#cfd4bc] text-[#32432a] bg-white">Cancel</button>
              <div className="text-[12.5px] text-[#627357] self-center ml-2">Verified badge auto • Instant live • 0% commission</div>
            </div>
          </div>
        )}

        {atab==='inquiries' && (
          <div className="bg-white border border-[#e2e0c9] rounded-[24px] p-5">
            <div className="text-[18px] font-[800] mb-4">Inquiries & Leads ({inquiries.length})</div>
            <div className="grid md:grid-cols-2 gap-4">
              {inquiries.map(iq=>{
                const pr = properties.find(p=>p.id===iq.propertyId)
                return (
                  <div key={iq.id} className="border border-[#e8e4cb] rounded-[16px] p-4">
                    <div className="text-[12px] text-[#6b7c5a]">{iq.date} • <span className={`px-2 py-[2px] rounded-full ${iq.status==='new'?'bg-amber-50 text-amber-700':'bg-emerald-50 text-emerald-700'}`}>{iq.status}</span></div>
                    <div className="font-[740] text-[#1a2514] mt-1">{pr?.title || iq.propertyId}</div>
                    <div className="text-[13.4px] text-[#3f4f35] mt-1">“{iq.message}”</div>
                    <div className="text-[12.7px] text-[#5d6f4e] mt-2">{iq.name} • {iq.phone}</div>
                    <div className="flex gap-2 mt-3">
                      <button onClick={()=> setInquiries(list => list.map(x=> x.id===iq.id ? {...x, status:'contacted'}:x))} className="px-3 py-[6px] border rounded-[9px] text-[12.5px]">Mark Contacted</button>
                      <button className="px-3 py-[6px] bg-[#1e5f15] text-white rounded-[9px] text-[12.5px]">Call</button>
                    </div>
                  </div>
                )
              })}
              {inquiries.length===0 && <div className="text-[#6b7c5e]">No inquiries yet.</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}