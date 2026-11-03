import linkPacificImg from '../assets/imagelinkpasific.png'
import DimcargoImg from '../assets/imagedimcargo.png'
import PbsiImg from '../assets/imagepbsi.png'
import AdmincbmImg from '../assets/imageadmincbm.png'
import AdminsequreImg from '../assets/imageadminsequre.png'
import AhmoilSpartImg from '../assets/imageahmoilsparepart.png'
import CbmImg from '../assets/imagecbmdashboard.png'
import SequreImg from '../assets/imagesequre.png'
import WmsImg from '../assets/imagewms.png'

export const projects = [
  {
    id: 2,
    title: 'Link Pacific Logistics',
    desc: 'Website company profile perusahaan logistik dengan layanan Air Freight, Export & Import, SOC, dan fitur tracking pengiriman secara real-time.',
    tags: ['WordPress', 'WooCommerce', 'Elementor'],
    category: 'Landing Page',
    color: '#10b981',
    images: linkPacificImg,
    url: 'https://linkpasipik.com/',
  },
  {
    id: 3,
    title: 'PBSI',
    desc: 'Sistem e-commerce untuk pemesanan shuttlecock, dilengkapi fitur manajemen produk, transaksi, dan pemantauan pesanan.',
    tags: ['Laravel', 'Figma', 'Tailwind CSS'],
    category: 'E-Commerce',
    color: '#f59e0b',
    images: PbsiImg,
    url: 'https://pbsi.sequre.id',
  },
  {
    id: 4,
    title: 'Dim-cargo',
    desc: 'Landing page perusahaan logistik dengan fitur tracking dan informasi layanan.',
    tags: ['WordPress', 'Elementor', 'SEO'],
    category: 'Landing Page',
    color: '#10b981',
    images: DimcargoImg,
    url: 'https://dim-cargo.co.id/',
  },
  {
    id: 5,
    title: 'CBM Dashboard',
    desc: 'Dashboard monitoring kondisi mesin berbasis data sensor real-time.',
    tags: ['React', 'Recharts', 'Tailwind CSS', 'REST API'],
    category: 'Dashboard',
    color: '#6366f1',
    images: CbmImg,
    url: 'https://hso-cms.qtrust.id',
  },
  {
    id: 6,
    title: 'Admin CBM',
    desc: 'Panel admin untuk manajemen perangkat dan konfigurasi sistem CBM.',
    tags: ['React', 'Bootstrap', 'Tailwind CSS', 'REST API'],
    category: 'Dashboard',
    color: '#0ea5e9',
    images: AdmincbmImg,
    url: 'https://cbm-admin.qtrust.id',
  },
  {
    id: 7,
    title: 'Sequre',
    desc: 'Platform keamanan digital dengan fitur monitoring akses dan audit trail.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    category: 'E-Commerce',
    color: '#8b5cf6',
    images: SequreImg,
    url: 'https://sconnect.sequre.id/',
  },
  {
    id: 8,
    title: 'Admin Sequre',
    desc: 'Dashboard admin untuk manajemen user, role, dan konfigurasi sistem Sequre.',
    tags: ['Laravel', 'Tailwind CSS', 'Alpine.js'],
    category: 'Dashboard',
    color: '#7c3aed',
    images: AdminsequreImg,
    url: 'https://admin.sequre.id/login',
  },
  {
    id: 9,
    title: 'WMS',
    desc: 'Warehouse Management System untuk pengelolaan stok, inbound, dan outbound barang.',
    tags: ['Yii', 'MySQL', 'Bootstrap'],
    category: 'Web App',
    color: '#f97316',
    images: WmsImg,
    url: 'https://wms.ethix.id/index.php?r=site/login',
  },
  {
    id: 10,
    title: 'Ahmoil Sparepart',
    desc: 'Sistem kasir dan manajemen stok untuk toko sparepart otomotif.',
    tags: ['Laravel', 'Bootstrap', 'jQuery'],
    category: 'Web App',
    color: '#ef4444',
    images: AhmoilSpartImg,
    url: 'https://ahmoil.com/sparepart',
  },
]

export const categories = ['All', 'Web App', 'Landing Page', 'E-Commerce', 'Dashboard']
