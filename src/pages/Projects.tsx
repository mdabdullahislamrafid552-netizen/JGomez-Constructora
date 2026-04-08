import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    id: 1,
    name: "Residencia Mocolí",
    location: "Isla Mocolí, Samborondón",
    status: "Terminado",
    image: "https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/658373201_931807186264140_1751357678198343637_n.jpg?stp=dst-jpg_e35_p1080x1080_tt6&_nc_cat=104&ig_cache_key=Mzg2MzE1Njg0ODM2NjU0NjI2NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE5NjF4MjA0OC5zZHIuQzMifQ%3D%3D&_nc_ohc=qr4lqa36V_IQ7kNvwGbQt7g&_nc_oc=Adqusjt4JgW54MvxQD-5fNQ00qhRzJZrf2hqcQLxSPjRVpE4WObr1KKRocXFm9tuiAE&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=MOyrNcMXnJhFSDyosxvTTQ&_nc_ss=7a32e&oh=00_Af28Q4i73T6rUqzavG-kG3EG_lGo9q_U_q6CpbsmH5rLGQ&oe=69DC0939",
    category: "terminadas"
  },
  {
    id: 2,
    name: "Villa Lagos",
    location: "Lagos de Batán, Samborondón",
    status: "En Desarrollo",
    image: "https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/640957796_904481438996715_3054823654082678446_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=MzgzNzc3NDcyMDMyNjAxMzkyOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEyODd4MTAyNC5zZHIuQzMifQ%3D%3D&_nc_ohc=YqFDO2NxrJ8Q7kNvwGFkUUr&_nc_oc=Adp66UUiLszxz0ctOOyCJE9JSv2BcLqYuv8bvgDstbPpYlQDL9Ppl3TQ3k3sLm8IayQ&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=0FbjoiNbrBrL2KSIfFVt2Q&_nc_ss=7a32e&oh=00_Af3dINfBn9AO5QPovW4VrxjuG8VlbG4OzzTa_lkkrQekFQ&oe=69DC1E89",
    category: "desarrollo"
  },
  {
    id: 3,
    name: "Casa EntreRíos",
    location: "EntreRíos, Samborondón",
    status: "Terminado",
    image: "https://instagram.fdac2-2.fna.fbcdn.net/v/t39.30808-6/634764292_897789999665859_5969179525574544668_n.jpg?stp=c0.171.1365.1706a_dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=MzgzMTk0NjI1OTUzNjQ4ODU0NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEzNjV4MjA0OC5zZHIuQzMifQ%3D%3D&_nc_ohc=CdQJ0PVtgNsQ7kNvwF7PYGC&_nc_oc=AdqFvxj78aYtr7p_27AmCICPDOGP5VTFzEcssp7qjoXyBddwg0mYWNd4Pl3v4VnjhG8&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=0FbjoiNbrBrL2KSIfFVt2Q&_nc_ss=7a32e&oh=00_Af2hU65jSLhDQsUuLPmN1x2BhluZg0NqEp83OFZehITWtw&oe=69DC085C",
    category: "terminadas"
  },
  {
    id: 4,
    name: "Proyecto Vista",
    location: "Ciudad Celeste, Samborondón",
    status: "En Desarrollo",
    image: "https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/605765525_858785823566277_8238174636483249915_n.jpg?stp=c0.0.960.1200a_dst-jpg_e35_tt6&_nc_cat=100&ig_cache_key=Mzc5NjU3NDUwNTY3NDgzMzE4Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjk2MHgxMjAxLnNkci5DMyJ9&_nc_ohc=ITjAaIbpDd4Q7kNvwGBJ1dA&_nc_oc=Adp5y7_ms1Q-ivV8LZwV1K3en-5qIyYF07bflzLod3P3poB9mXROKVJX37DpHbSgY4A&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=0FbjoiNbrBrL2KSIfFVt2Q&_nc_ss=7a32e&oh=00_Af1kuEcIVX7QmvO9odxdqx_S_DwHJL-MBbC9eH5HPoeQaQ&oe=69DC129D",
    category: "desarrollo"
  },
  {
    id: 5,
    name: "Residencia Celeste",
    location: "Ciudad Celeste, Samborondón",
    status: "Terminado",
    image: "https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/601953638_854776977300495_6652644203410108287_n.jpg?stp=c0.0.960.1200a_dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=Mzc5MjU3MzE3NzA0NzE2OTI4Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjk2MHgxMjAxLnNkci5DMyJ9&_nc_ohc=1Ltf7sBACKsQ7kNvwFHb6gz&_nc_oc=AdrJUvpcJJXOAzHEae4qOGN7DvmwWScDX5g84X1_-1NO-BByZVWHgikbPGO-UfLZFd8&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=0FbjoiNbrBrL2KSIfFVt2Q&_nc_ss=7a32e&oh=00_Af1-zkCPQpLxqNq4YS5U87ConWoBvq_FPWtnXdpG0hR_eA&oe=69DC0425",
    category: "terminadas"
  },
  {
    id: 6,
    name: "Villa del Parque",
    location: "Parque Histórico, Samborondón",
    status: "En Desarrollo",
    image: "https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/599702865_848511987926994_8275908307604909712_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=Mzc4NjQ0NzU0Njc1NjIxNTg4NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4OTYwLnNkci5DMyJ9&_nc_ohc=j3z7MntenZcQ7kNvwE6c91E&_nc_oc=Adpu-K44CFbokZHedStaSilIU8HHlrdhf0K4vWWct1yRv3QWrZj2-8n60-agQ7L_9D4&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=Z3M6x6dxMYZ19G-sGcJgpw&_nc_ss=7a32e&oh=00_Af2UWFTMTpKDNA6qoXTG8bzB7MvpbRoXi6Ip0JcgKVIMkQ&oe=69DC0642",
    category: "desarrollo"
  },
  {
    id: 7,
    name: "Casa Moderna",
    location: "Isla Mocolí, Samborondón",
    status: "Terminado",
    image: "https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/592436341_839068055538054_5397526671326833923_n.jpg?stp=c0.0.959.960a_dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=Mzc3NzAzOTkzMzIzNjkwNjExMw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjk2MHg5NjAuc2RyLkMzIn0%3D&_nc_ohc=HzosahZUW8wQ7kNvwEWVn0A&_nc_oc=AdoW5IYdpcMxkeZcmiA7MF0gXD_Oau5ESxPyjrUi4iiBgjVd_N-Gj3BogVS3aO7rHE8&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=Z3M6x6dxMYZ19G-sGcJgpw&_nc_ss=7a32e&oh=00_Af2Gq37HZFTMNgDlqfHD65JZrbkfI1o46JEXA4x3-DR5YA&oe=69DBEE9D",
    category: "terminadas"
  },
  {
    id: 8,
    name: "Proyecto Contemporáneo",
    location: "Lagos de Batán, Samborondón",
    status: "En Desarrollo",
    image: "https://instagram.fdac2-1.fna.fbcdn.net/v/t51.82787-15/591165653_18062526989535789_1978235324508505401_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=104&ig_cache_key=Mzc4MjA5ODQ1MzM4NTI3ODg5MDE4MDYyNTI2OTg2NTM1Nzg5.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4OTYwLnNkci5DMyJ9&_nc_ohc=jtIROWfbzCQQ7kNvwEUwLQj&_nc_oc=AdqFKR0VYIpfP6AgKMvO2g9EAERlSGIU1gBGEvEENJwwtPJR2AoYJobpUGvub5QnuN0&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=Z3M6x6dxMYZ19G-sGcJgpw&_nc_ss=7a32e&oh=00_Af0G0DaLrZEukaf_syD3XVrxro0o5p9414dMs2hNQ4sHWA&oe=69DC1BBA",
    category: "desarrollo"
  },
  {
    id: 9,
    name: "Residencia Minimalista",
    location: "EntreRíos, Samborondón",
    status: "Terminado",
    image: "https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/548808023_779471511497709_6989694425706681265_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=MzcyNTQ2NDU4NzQwNDMyNzQxMw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjk2MHgxMjAwLnNkci5DMyJ9&_nc_ohc=xafQtZb-e_gQ7kNvwH3M2wS&_nc_oc=Adq_IpNL0MvX7yfE3qdO065Mz3P0ydMRCzxWxnS3nJqSFmHiZ369uhzjiuHj0fydMdg&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=Z3M6x6dxMYZ19G-sGcJgpw&_nc_ss=7a32e&oh=00_Af2W9zA-xf8s-WjgHGVMPH0AsF-klTWgVF3R0G-jegruQg&oe=69DC1259",
    category: "terminadas"
  },
  {
    id: 10,
    name: "Villa de Lujo",
    location: "Isla Mocolí, Samborondón",
    status: "En Desarrollo",
    image: "https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/549293157_779474351497425_7781256826355776926_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=100&ig_cache_key=MzcyNjE4OTY4MDU0MzI0NDk3MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEyODB4OTYwLnNkci5DMyJ9&_nc_ohc=1RGlbsALmm4Q7kNvwG2sxjS&_nc_oc=AdrKvMbwrBkGCyryxZ75lX-9iqh5-wsmPXZ7wakf3MeA1W0nHE-zjV15Ptf_Mk0H_Es&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=Z3M6x6dxMYZ19G-sGcJgpw&_nc_ss=7a32e&oh=00_Af2Yqm0Q04GT_7_xZWjomHfmNcpGwIQwJfidRSfVeHn45Q&oe=69DC1B9F",
    category: "desarrollo"
  },
  {
    id: 11,
    name: "Casa Elegante",
    location: "Lagos de Batán, Samborondón",
    status: "Terminado",
    image: "https://instagram.fdac2-2.fna.fbcdn.net/v/t39.30808-6/549238826_779478698163657_6168322267469652747_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=103&ig_cache_key=MzczMDUzODAyNjM2NDY4MzY1NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEyODB4OTYwLnNkci5DMyJ9&_nc_ohc=OGqwUV28_UYQ7kNvwE7D6tL&_nc_oc=AdqUuz79MtAupBqsKrAcZcVRP87D28lGVW9YIsy-EGvTZtOapALzHmNx-4GIdTMC7Ws&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=Z3M6x6dxMYZ19G-sGcJgpw&_nc_ss=7a32e&oh=00_Af2jko7ZVGOybc4i5yJ8Ne1hUdsKcKaprk_kAsvS2cBrSA&oe=69DC058B",
    category: "terminadas"
  },
  {
    id: 12,
    name: "Proyecto Exclusivo",
    location: "Ciudad Celeste, Samborondón",
    status: "En Desarrollo",
    image: "https://instagram.fdac2-2.fna.fbcdn.net/v/t51.82787-15/571556749_18426998473104568_2067054161916514359_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&ig_cache_key=Mzc1NjMxNTc2ODIzMDE3NjAyOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4OTYwLnNkci5DMyJ9&_nc_ohc=2cnBH8k4wxkQ7kNvwHPSJxq&_nc_oc=AdpKdMPVTbQaj6FulGPP5NNuP7dmHGYJVH1rD12nfpopM3xYyYShDYCRvCqLLrByIvs&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=Z3M6x6dxMYZ19G-sGcJgpw&_nc_ss=7a32e&oh=00_Af3iqklDKGYvp0r2U5c7m9nMhKT29GSQMDqObvy7cird2w&oe=69DBEEB2",
    category: "desarrollo"
  },
  {
    id: 13,
    name: "Residencia Vanguardia",
    location: "Isla Mocolí, Samborondón",
    status: "Terminado",
    image: "https://instagram.fdac2-2.fna.fbcdn.net/v/t39.30808-6/572032526_815832721194921_6348441223429108648_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=Mzc1NjYzMDIzMTI5MDgyOTM4OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEyODB4MTI4MC5zZHIuQzMifQ%3D%3D&_nc_ohc=QZB2wdDVTr4Q7kNvwGpTwA5&_nc_oc=AdogCKYhdFCL3IxxK9iVw9YLzwtX9O6wPwxE-w1cdqgYp_Xfd5H0c5sC2znOIBlzGrc&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=Z3M6x6dxMYZ19G-sGcJgpw&_nc_ss=7a32e&oh=00_Af2jJ7b4CteM76d6fn9ajv7ADI_yPH_pWSfWRPfyc9joLA&oe=69DBFCE6",
    category: "terminadas"
  },
  {
    id: 14,
    name: "Villa Serena",
    location: "Lagos de Batán, Samborondón",
    status: "En Desarrollo",
    image: "https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/582760396_829171526527707_5594900803817807961_n.jpg?stp=c0.0.768.960a_dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=Mzc2NzQ2ODA1MTEyNjg1ODU2Mw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjc2OXg5NjAuc2RyLkMzIn0%3D&_nc_ohc=m7Bx7vAgym8Q7kNvwGkBd3J&_nc_oc=AdoHFCJ6tUpz5U5x0ZFUR7dd23yGWkTbcdp6tkDAbNdvmjjjrZhoCky1pTijns8uj80&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=Z3M6x6dxMYZ19G-sGcJgpw&_nc_ss=7a32e&oh=00_Af1d4u7mY9t8vhtJ2zJ5VIf3RcT0art9s0G6ks9ky_P8Vg&oe=69DC1462",
    category: "desarrollo"
  },
  {
    id: 15,
    name: "Casa del Sol",
    location: "EntreRíos, Samborondón",
    status: "Terminado",
    image: "https://instagram.fdac2-2.fna.fbcdn.net/v/t39.30808-6/580642395_823263490451844_4356599703616143009_n.jpg?stp=c0.0.1440.1135a_dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=Mzc2MjI3NzMzNDY5NTk3OTE4NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTEzNi5zZHIuQzMifQ%3D%3D&_nc_ohc=0tH8JugvkXcQ7kNvwGkeMmG&_nc_oc=AdrdXbKqK7EGCbRQThiJ3xiMTpslFrwyY46IzKMJxjQHF81UKd682v8GRQKiKwwb5ks&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=Z3M6x6dxMYZ19G-sGcJgpw&_nc_ss=7a32e&oh=00_Af1uTeLHKqyS29U8jH7U5FOagOHPPTmWJlar-KIzjAPEjA&oe=69DBF779",
    category: "terminadas"
  }
];

export default function Projects() {
  const [filter, setFilter] = useState<"todos" | "terminadas" | "desarrollo">("todos");

  const filteredProjects = projects.filter(p => filter === "todos" || p.category === filter);

  return (
    <div className="pt-40 pb-32 bg-base min-h-screen">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="mb-24 text-center">
          <motion.h1 
            className="text-6xl md:text-[7vw] font-serif text-primary-dark mb-10 font-light tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            Portafolio
          </motion.h1>
          <motion.div 
            className="flex flex-wrap justify-center gap-8 md:gap-12 mt-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {[
              { id: "todos", label: "Todos" },
              { id: "terminadas", label: "Casas Terminadas" },
              { id: "desarrollo", label: "En Desarrollo" }
            ].map((btn) => (
              <button 
                key={btn.id}
                onClick={() => setFilter(btn.id as any)}
                className={`uppercase tracking-[0.2em] text-xs font-semibold pb-2 border-b transition-all duration-500 ${
                  filter === btn.id 
                    ? "border-primary text-primary" 
                    : "border-transparent text-ink-light hover:text-primary"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24 md:gap-y-32">
          {filteredProjects.map((project, index) => (
            <motion.div 
              key={project.id}
              className={`group cursor-pointer ${index % 2 === 1 ? 'md:mt-32' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="overflow-hidden mb-8 aspect-[4/5] bg-gray-100 reveal-mask relative">
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center">
                  <span className="text-white uppercase tracking-[0.2em] text-xs font-semibold border border-white/50 px-6 py-3 backdrop-blur-sm">
                    Ver Proyecto
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-serif text-primary-dark mb-3">{project.name}</h3>
                  <p className="text-ink-light text-sm tracking-[0.1em] uppercase">{project.location}</p>
                </div>
                <span className={`text-[10px] uppercase tracking-[0.2em] px-4 py-2 border ${project.status === "Terminado" ? "text-accent border-accent/30" : "text-primary border-primary/30"}`}>
                  {project.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}

