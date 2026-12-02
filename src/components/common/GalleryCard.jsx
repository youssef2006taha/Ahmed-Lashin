import { ArrowUpRight } from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const statements = [
  {en: "statement1", ar: "جملة1"},
  {en: "statement2", ar: "جملة2"},
  {en: "statement3", ar: "جملة3"},
  {en: "statement4", ar: "جملة4"},
  {en: "statement5", ar: "جملة5"},
]

export default function GalleryCard({ image, index, contactPath = "/contact" }) {
  const {currentLang} = useSelector((state) => state.lang)
  return (
    <article className="group relative isolate aspect-[5/6] overflow-hidden bg-bg-layout">
      {/* Image */}
      <img
        src={image}
        alt={`Project ${index + 1}`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
      />

      {/* Overlay */}
      <div className="absolute inset-0 flex items-end justify-between bg-black/0 p-5 transition-colors duration-500 group-hover:bg-black/50">
        <span className="translate-y-3 text-sm font-medium tracking-widest text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          {statements[Math.floor(Math.random() * statements.length)][currentLang]}
        </span>

        <Link
          to={contactPath}
          aria-label="Contact us about this project"
          className="grid size-11 translate-y-3 place-items-center border border-white/70 text-white opacity-0 transition-all duration-500 hover:bg-white hover:text-black group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight size={20} />
        </Link>
      </div>
    </article>
  );
}
