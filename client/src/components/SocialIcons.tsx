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
    <div className="flex flex-wrap justify-center gap-6 mt-8">
      {links.map((link, index) => {
        const Icon = iconMap[link.platform.toLowerCase()] || FaGithub;
        
        return (
          <motion.a
            key={`${link.platform}-${index}`}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + (index * 0.1) }}
            whileHover={{ 
              scale: 1.2, 
              filter: "brightness(1.5)",
              y: -4 
            }}
            className="text-[#FCD34D] hover:text-[#FFEBA0] transition-colors duration-300"
          >
            <Icon className="w-6 h-6 drop-shadow-[0_0_8px_rgba(252,211,77,0.5)]" />
          </motion.a>
        );
      })}
    </div>
  );
}
