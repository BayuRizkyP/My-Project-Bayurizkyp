import linkPacificImg from '../assets/imagelinkpasific.png'
import DimcargoImg from '../assets/imagedimcargo.png'
import PbsiImg from '../assets/imagepbsi.png'
import AdmincbmImg from '../assets/imageadmincbm.png'
import AdminsequreImg from '../assets/imageadminsequre.png'
import AhmoilSpartImg from '../assets/imageahmoilsparepart.png'
import CbmImg from '../assets/imagecbmdashboard.png'
import SequreImg from '../assets/imagesequre.png'
import WmsImg from '../assets/imagewms.png'
import DimcargoVideo from '../assets/videos/dimcargo-demo.webm'
import LinkpasipikVideo from '../assets/videos/linkpasipik-demo.webm'

/*
  Each project:
  - desc:    what the thing is, one or two plain sentences
  - context: where it was built (employer / freelance). Leave '' if not sure.
  - video:   OPTIONAL — demo clip (import from ../assets/videos/), recorded on
             STAGING with dummy data only. Plays on hover; falls back to `images`.
  - role:    OPTIONAL — what *you* did on it, in your own words. This is the
             part recruiters read, and the part nobody else can write for you.
             Shown under the description when filled in.

  TODO(Bayu): fill `role` for at least the three featured projects and
  double-check every `context`.
*/
export const projects = [
  {
    id: 8,
    title: 'SeQure Admin',
    desc: 'Admin dashboard for SeQure, QTrust’s QR-based product authentication and anti-counterfeiting platform. Includes the Oil and Sparepart modules.',
    context: 'QTrust',
    role: '',
    tags: ['Laravel', 'Tailwind CSS', 'Alpine.js'],
    category: 'Dashboard',
    images: AdminsequreImg,
    url: 'https://admin.sequre.id/login',
  },
  {
    id: 7,
    title: 'SeQure Connect',
    desc: 'Web app on the SeQure platform for QR-based product authentication.',
    context: 'QTrust',
    role: '',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    category: 'Web app',
    images: SequreImg,
    url: 'https://sconnect.sequre.id/',
  },
  {
    id: 5,
    title: 'CBM Dashboard',
    desc: 'Monitoring dashboard that shows machine condition from real-time sensor data.',
    context: 'QTrust',
    role: '',
    tags: ['React', 'Recharts', 'Tailwind CSS', 'REST API'],
    category: 'Dashboard',
    images: CbmImg,
    url: 'https://hso-cms.qtrust.id',
  },
  {
    id: 6,
    title: 'CBM Admin',
    desc: 'Admin panel for managing devices and system configuration behind the CBM dashboard.',
    context: 'QTrust',
    role: '',
    tags: ['React', 'Bootstrap', 'Tailwind CSS', 'REST API'],
    category: 'Dashboard',
    images: AdmincbmImg,
    url: 'https://cbm-admin.qtrust.id',
  },
  {
    id: 10,
    title: 'AHM Oil Sparepart',
    desc: 'Point-of-sale and stock management for an automotive sparepart store.',
    context: 'QTrust',
    role: '',
    tags: ['Laravel', 'Bootstrap', 'jQuery'],
    category: 'Web app',
    images: AhmoilSpartImg,
    url: 'https://ahmoil.com/sparepart',
  },
  {
    id: 3,
    title: 'PBSI Shuttlecock Store',
    desc: 'Online ordering for shuttlecocks, with product management, transactions and order tracking.',
    context: 'QTrust',
    role: '',
    tags: ['Laravel', 'Figma', 'Tailwind CSS'],
    category: 'E-commerce',
    images: PbsiImg,
    url: 'https://pbsi.sequre.id',
  },
  {
    id: 9,
    title: 'WMS',
    desc: 'Warehouse management system for stock, inbound and outbound goods.',
    context: '',
    role: '',
    tags: ['Yii', 'MySQL', 'Bootstrap'],
    category: 'Web app',
    images: WmsImg,
    url: 'https://wms.ethix.id/index.php?r=site/login',
  },
  {
    id: 2,
    title: 'Link Pacific Logistics',
    desc: 'Company site for a logistics firm: air freight, export–import and SOC services, plus shipment tracking.',
    context: 'PT Link Pasipik Indonusa',
    role: '',
    tags: ['WordPress', 'WooCommerce', 'Elementor'],
    category: 'Website',
    images: linkPacificImg,
    video: LinkpasipikVideo,
    url: 'https://linkpasipik.com/',
  },
  {
    id: 4,
    title: 'Dim Cargo',
    desc: 'Landing page for a logistics company with service information and shipment tracking.',
    context: '',
    role: '',
    tags: ['WordPress', 'Elementor', 'SEO'],
    category: 'Website',
    images: DimcargoImg,
    video: DimcargoVideo,
    url: 'https://dim-cargo.co.id/',
  },
]

export const featuredIds = [8, 5, 3]

export const categories = ['All', 'Dashboard', 'Web app', 'E-commerce', 'Website']
