import React from "react";

const AREAS = [
  { slug:"aguas", title:"Aguas", desc:"Soluciones para captación, potabilización y reúso.", galleryBg:"blue", bleed:"right" },
  { slug:"efluentes-urbanos", title:"Efluentes urbanos", desc:"Diseño y operación de PTAR/EDAR con estabilidad y cumplimiento.", galleryBg:"white", bleed:"left" , reverse:true},
  { slug:"efluentes-industriales-bioenergia", title:"Efluentes industriales y bioenergía", desc:"Tratamiento integral y valorización energética (biogás).", galleryBg:"green", bleed:"right" },
  { slug:"aire-gases", title:"Aire y gases", desc:"Abatimiento de olores y emisiones, monitoreo y normativa.", galleryBg:"white", bleed:"left", reverse:true },
  { slug:"equipos", title:"Equipamiento electromecánico", desc:"Provisión e integración de equipos con soporte técnico.", galleryBg:"blue", bleed:"right" },
];

const Gallery = ({slug}) => {
  const imgs = [1,2,3,4].map(n => `/src/assets/img/areas/${slug}/${n}.jpg`);
  return (
    <div className="gallery">
      {imgs.map((src, i) => <button key={i} className="photov" data-img={src} style={{'--bg':`url(${src})`}}></button>)}
    </div>
  );
};

const bleedClass = (bg, side) => {
  if(bg==="blue")  return side==="right" ? "bleed-blue-right"  : "bleed-blue-left";
  if(bg==="green") return side==="right" ? "bleed-green-right" : "bleed-green-left";
  return "bleed-white"; // blanco
};

export default function Areas(){
  return (
    <section id="areas">
      {AREAS.map((a, idx) => (
        <article key={a.slug} className={"area-row " + bleedClass(a.galleryBg, a.bleed)}>
          <div className={"container area-grid " + (a.reverse ? "reverse": "")}>
            <div className="text text-card">
              <h3 className="text-2xl font-extrabold mb-2">{a.title}</h3>
              <p className="text-slate-600">{a.desc}</p>
              <ul className="list-disc ml-5 mt-2 text-slate-600 space-y-1">
                <li>Ingeniería y optimización de procesos.</li>
                <li>Operación asistida y mejoras de desempeño.</li>
                <li>Calidad de salida, reúso y eficiencia.</li>
              </ul>
            </div>
            <Gallery slug={a.slug} />
          </div>
        </article>
      ))}
    </section>
  );
}