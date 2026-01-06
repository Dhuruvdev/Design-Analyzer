import { 
  FaInstagram, 
  FaSnapchatGhost, 
  FaPinterest, 
  FaFacebookF, 
  FaRedditAlien, 
  FaSpotify, 
  FaGithub, 
  FaTelegramPlane, 
  FaYoutube 
} from "react-icons/fa";
import { motion } from "framer-motion";

interface SocialLinksProps {
  links: { platform: string; url: string }[];
}

const iconMap: Record<string, React.ElementType> = {
  instagram: FaInstagram,
  snapchat: FaSnapchatGhost,
  pinterest: FaPinterest,
  facebook: FaFacebookF,
  reddit: FaRedditAlien,
  spotify: FaSpotify,
  github: FaGithub,
  telegram: FaTelegramPlane,
  youtube: FaYoutube,
};

export function SocialIcons({ links, design = "pixel" }: SocialLinksProps & { design?: string }) {
  const isPixel = design === "pixel";
  
  return (
    <div className={`flex flex-wrap justify-center gap-x-6 gap-y-4 mt-8 w-full max-w-[320px] ${isPixel ? "font-mono" : ""}`}>
      {links.map((link, index) => {
        const Icon = iconMap[link.platform.toLowerCase()] || FaGithub;
        
        return (
          <motion.a
            key={`${link.platform}-${index}`}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            className={`text-[#FCD34D] opacity-30 hover:opacity-100 transition-opacity duration-200 ${
              design === "minimal" ? "opacity-20" : ""
            }`}
          >
            <Icon className="w-7 h-7" />
          </motion.a>
        );
      })}
    </div>
  );
}
