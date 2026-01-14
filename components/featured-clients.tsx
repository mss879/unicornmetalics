'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

type Category = 'all' | 'privatesector' | 'publicsector' | 'non-governmental' | 'foreignmissions' | 'universities' | 'technicalcolleges';

const categories: { id: Category; label: string }[] = [
  { id: 'privatesector', label: 'Private Sector' },
  { id: 'publicsector', label: 'Public Sector' },
  { id: 'non-governmental', label: 'NGOs' },
  { id: 'foreignmissions', label: 'Foreign Missions' },
  { id: 'universities', label: 'Universities' },
  { id: 'technicalcolleges', label: 'Technical Colleges' },
  { id: 'all', label: 'Show All' },
];

const clients = [
    // Private Sector
    { name: 'Coca-Cola Beverages Lanka', category: 'privatesector', img: '/assets/img/clients/private/coca-cola.png', link: 'https://lk.coca-cola.com/en/home' },
    { name: 'Singer Sri Lanka', category: 'privatesector', img: '/assets/img/clients/private/singer.png', link: 'https://www.singersl.com/' },
    { name: 'Holcim Sri Lanka', category: 'privatesector', img: '/assets/img/clients/private/holcim.png', link: 'https://www.holcim.com/media/media-releases/lafargeholcim-to-divest-holcim-lanka' },
    { name: 'Toyota Lanka', category: 'privatesector', img: '/assets/img/clients/private/toyota.png', link: 'https://www.toyota.lk/' },
    { name: 'Etisalat', category: 'privatesector', img: '/assets/img/clients/private/etisalat.png', link: 'https://hutch.lk/' },
    { name: 'Colombo Hilton', category: 'privatesector', img: '/assets/img/clients/private/hilton.png', link: 'https://www.hilton.com/en/brands/hilton-hotels/' },
    { name: 'Orange', category: 'privatesector', img: '/assets/img/clients/private/oreal-orange.png', link: 'https://orel.com/orange-electric/' },
    { name: 'Hirdramani', category: 'privatesector', img: '/assets/img/clients/private/hirdaramani.png', link: 'https://www.hirdaramani.com/' },
    { name: 'Brandix', category: 'privatesector', img: '/assets/img/clients/private/brandix.png', link: 'https://brandix.com/' },
    { name: 'MAS Unichela / MAS Active', category: 'privatesector', img: '/assets/img/clients/private/mas.png', link: 'www.masholdings.com' },
    { name: 'ATG Gloves', category: 'privatesector', img: '/assets/img/clients/private/atg.png', link: 'https://www.atg-glovesolutions.com/en' },
    { name: 'Sri Lankan Airlines', category: 'privatesector', img: '/assets/img/clients/private/sri-lankan-airlines.png', link: 'https://www.srilankan.com/' },
    { name: 'Sri Lanka Telecom', category: 'privatesector', img: '/assets/img/clients/private/slt.png', link: 'https://www.slt.lk/' },
    { name: 'Dialog Axiata', category: 'privatesector', img: '/assets/img/clients/private/dialog-axita.png', link: 'https://www.dialog.lk/' },
    { name: 'Mobitel', category: 'privatesector', img: '/assets/img/clients/private/slt.png', link: 'https://www.mobitel.lk/' },
    { name: 'Kelani Cables', category: 'privatesector', img: '/assets/img/clients/private/kelani-cables.png', link: 'https://kelanicables.com/' },
    { name: 'Dankotuwa Porcelain', category: 'privatesector', img: '/assets/img/clients/private/dankotuwa.png', link: 'https://www.dankotuwa.com/' },
    { name: 'Ansell Lanka', category: 'privatesector', img: '/assets/img/clients/private/ansell.png', link: 'https://www.ansell.com/in/en/about-us/media-center/press-releases/ansell-acquires-sri-lanka-glove-manufacturer-hands-international' },
    { name: 'AGIO Tobacco Company', category: 'privatesector', img: '/assets/img/clients/private/agio.png', link: 'http://www.agiocigars.com/' },
    { name: 'Lion Brewery', category: 'privatesector', img: '/assets/img/clients/private/lion-brewery.png', link: 'http://www.lionbeer.com/' },
    { name: 'Hayleys-ADC Textile', category: 'privatesector', img: '/assets/img/clients/private/hayleys.png', link: 'https://www.hayleys.com/' },
    { name: 'Haycarb', category: 'privatesector', img: '/assets/img/clients/private/haycarb.png', link: 'https://www.haycarb.com/' },
    { name: 'Stassen Exports', category: 'privatesector', img: '/assets/img/clients/private/stassen.png', link: 'https://www.stassengroup.com/' },
    { name: 'United Motors', category: 'privatesector', img: '/assets/img/clients/private/united-motors-lanka.png', link: 'https://www.unitedmotors.lk/' },
    { name: 'CIC Fertilizers', category: 'privatesector', img: '/assets/img/clients/private/cic.png', link: 'https://cic.lk/our-segments/agri-produce/' },
    { name: 'CIC Feeds', category: 'privatesector', img: '/assets/img/clients/private/cic.png', link: 'https://www.cic.lk/' },
    { name: 'Ceylon Heavy Industries', category: 'privatesector', img: '/assets/img/clients/private/ceylon-heavy-industries.png', link: 'https://www.ceylonsteel.com/' },
    { name: 'Primal Glass Plc', category: 'privatesector', img: '/assets/img/clients/private/primal-glass.png', link: 'https://pgpglassceylon.com/' },
    { name: 'Loadstar', category: 'privatesector', img: '/assets/img/clients/private/camso-loadstar.png', link: 'https://theloadstar.com/' },
    { name: 'Arpico', category: 'privatesector', img: '/assets/img/clients/private/arpico.png', link: 'https://arpicosupercentre.com/' },
    { name: 'Jinasena', category: 'privatesector', img: '/assets/img/clients/private/jinasena.png', link: 'https://www.jinasena.com/' },
    
    // Public Sector
    { name: 'Sri Lanka Standard Institute', category: 'publicsector', img: '/assets/img/clients/public/slsi.png', link: 'https://www.slsi.lk/index.php?lang=en' },
    { name: 'Central Environment Authority', category: 'publicsector', img: '/assets/img/clients/public/central-environment-authority.png', link: 'https://www.cea.lk/web/en' },
    { name: 'Ceylon Petroleum Corporation', category: 'publicsector', img: '/assets/img/clients/public/ceylon-petroleum-corporation.png', link: 'https://ceypetco.gov.lk/' },
    { name: 'Sri Lanka Ports Authority', category: 'publicsector', img: '/assets/img/clients/public/sri-lanka-ports-authority.png', link: 'https://www.slpa.lk/' },
    { name: 'Airport & Aviation', category: 'publicsector', img: '/assets/img/clients/public/airport-aviation-services.png', link: 'https://www.airport.lk/' },
    { name: 'Ceylon Electricity Board', category: 'publicsector', img: '/assets/img/clients/public/ceylon-electricity-board.png', link: 'https://www.ceb.lk/' },
    { name: 'National Water Supply & Drainage Board', category: 'publicsector', img: '/assets/img/clients/public/national-water-supply-and-drainage-board.png', link: 'https://www.waterboard.lk/' },
    { name: 'Lanka Electricity Co', category: 'publicsector', img: '/assets/img/clients/public/leco.png', link: 'https://www.leco.lk/index_e.php' },
    { name: 'Lanka Transformers', category: 'publicsector', img: '/assets/img/clients/public/lanka-transformers.png', link: 'http://ltl.lk/' },
    { name: 'Sri Lanka Navy', category: 'publicsector', img: '/assets/img/clients/public/sri-lanka-navy.png', link: 'https://www.navy.lk/' },
    { name: 'Special Task Force', category: 'publicsector', img: '/assets/img/clients/public/stf.png', link: 'https://www.police.lk/' },
    { name: 'Ceylon Fishery & Harbor Corporation', category: 'publicsector', img: '/assets/img/clients/public/cfhc.png', link: 'http://www.cfhc.gov.lk/' },

    // Foreign Missions
    { name: 'U. S. Embassy', category: 'foreignmissions', img: '/assets/img/clients/foreign/us-embassy.png', link: 'https://lk.usembassy.gov/' },
    { name: 'British High Commission', category: 'foreignmissions', img: '/assets/img/clients/foreign/british-high-commision.png', link: 'https://www.gov.uk/world/organisations/british-high-commission-colombo' },

    // Technical Colleges
    { name: 'Vocational Training Institute', category: 'technicalcolleges', img: '/assets/img/clients/collages/vocational-training-institute.png', link: 'https://www.vtasl.gov.lk/' },
    { name: 'NAITA', category: 'technicalcolleges', img: '/assets/img/clients/collages/national-apprentice-&-industrial-training-institute.png', link: 'https://naita.gov.lk/' },

    // Universities
    { name: 'University of Moratuwa', category: 'universities', img: '/assets/img/clients/university/university-of-moratuwa.png', link: 'https://uom.lk/' },
    { name: 'University of Peradeniya', category: 'universities', img: '/assets/img/clients/university/university-of-peradeniya.png', link: 'https://www.pdn.ac.lk/' },
    { name: 'Open University of Sri Lanka', category: 'universities', img: '/assets/img/clients/university/open-university-of-sri-lanka.png', link: 'https://ou.ac.lk/' },
    { name: 'University of Ruhuna', category: 'universities', img: '/assets/img/clients/university/university-of-ruhuna.png', link: 'https://www.ruh.ac.lk/' },
    { name: 'Eastern University', category: 'universities', img: '/assets/img/clients/university/eastern-university.png', link: 'https://www.esn.ac.lk/' },
    { name: 'University of Jaffna', category: 'universities', img: '/assets/img/clients/university/university-of-jaffna.png', link: 'https://www.jfn.ac.lk/' },

    // NGOs
    { name: 'GIZ', category: 'non-governmental', img: '/assets/img/clients/NGOs/giz.png', link: 'https://www.giz.de/en/worldwide/353.html' },
    { name: 'JICA', category: 'non-governmental', img: '/assets/img/clients/NGOs/jica.png', link: 'https://www.jica.go.jp/srilanka/english/index.html' },
    { name: 'ICRC', category: 'non-governmental', img: '/assets/img/clients/NGOs/icrc.png', link: 'https://www.icrc.org/en/where-we-work/asia-pacific/sri-lanka' },
    { name: 'CARE', category: 'non-governmental', img: '/assets/img/clients/NGOs/care.png', link: 'https://www.care.org/our-work/where-we-work/sri-lanka/' },
    { name: 'World University Services of Canada', category: 'non-governmental', img: '/assets/img/clients/NGOs/wusc.png', link: 'https://wusc.ca/' },
    { name: 'Swiss Contact', category: 'non-governmental', img: '/assets/img/clients/NGOs/swisscontact.png', link: 'https://www.swisscontact.org/en' },
    { name: 'SOS Children\'s Village', category: 'non-governmental', img: '/assets/img/clients/NGOs/sos-cv.png', link: 'https://www.soschildrensvillages.lk/' },
    { name: 'Don Bosco', category: 'non-governmental', img: '/assets/img/clients/NGOs/don-bosco-mondo.png', link: 'https://www.don-bosco-mondo.com/' },
];

export default function FeaturedClients() {
  const [filter, setFilter] = useState<Category>('privatesector');

  const filteredClients = clients.filter(
    (client) => filter === 'all' || client.category === filter
  );

  return (
    <section id="gallery-list-section" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-black">
            FEATURED CLIENTS
          </h2>
          <div className="w-24 h-1 bg-black mx-auto"></div>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap justify-center gap-1 p-1.5 rounded-full bg-gradient-to-b from-zinc-700/50 via-zinc-900/80 to-black backdrop-blur-md border border-white/10 shadow-xl ring-1 ring-white/5">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`
                  relative px-6 py-3 rounded-full text-base font-medium transition-all duration-300
                  ${
                    filter === category.id
                      ? 'text-black bg-white shadow-lg scale-[1.02]'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredClients.map((client) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={client.name}
                className="group relative aspect-[3/2] bg-white rounded-lg overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <a 
                  href={client.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full h-full relative p-6"
                >
                  <div className="relative w-full h-full flex items-center justify-center">
                    {/* Placeholder for images since we don't have the actual assets */}
                     <div className="absolute inset-0 flex items-center justify-center">
                        <Image
                            src={client.img}
                            alt={client.name}
                            fill
                            className="object-contain p-4 filter grayscale group-hover:grayscale-0 transition-all duration-300"
                            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                        />
                     </div>
                  </div>
                  
                  {/* Overlay text */}
                  <div className="absolute inset-0 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-center text-sm font-medium px-4">
                      {client.name}
                    </span>
                  </div>
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredClients.length === 0 && (
            <div className="text-center text-gray-500 py-12">
                No clients found in this category.
            </div>
        )}
      </div>
    </section>
  );
}
