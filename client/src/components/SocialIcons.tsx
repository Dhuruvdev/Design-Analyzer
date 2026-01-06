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

export function SocialIcons({ links }: SocialLinksProps) {
  return (
    <div className="grid grid-cols-5 md:grid-cols-9 gap-8 md:gap-12 mt-16 max-w-4xl mx-auto items-center justify-items-center">
      {links.map((link, index) => {
        const Icon = iconMap[link.platform.toLowerCase()] || FaGithub;
        
        return (
          <motion.a
            key={`${link.platform}-${index}`}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3 + (index * 0.05), duration: 0.5 }}
            whileHover={{ 
              scale: 1.25,
              filter: "drop-shadow(0 0 15px rgba(252,211,77,0.4))",
            }}
            whileTap={{ scale: 0.95 }}
            className="text-[#FCD34D] opacity-30 hover:opacity-100 transition-all duration-500 group"
          >
            <Icon className="w-8 h-8 md:w-9 md:h-9" />
          </motion.a>
        );
      })}
    </div>
  );
}
