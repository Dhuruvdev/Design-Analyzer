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
    <div className="grid grid-cols-6 gap-x-8 gap-y-4 mt-12 max-w-xs mx-auto justify-items-center">
      {links.map((link, index) => {
        const Icon = iconMap[link.platform.toLowerCase()] || FaGithub;
        
        return (
          <motion.a
            key={`${link.platform}-${index}`}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ 
              scale: 1.15,
            }}
            className="text-[#FCD34D] opacity-40 hover:opacity-100 transition-opacity duration-200"
          >
            <Icon className="w-8 h-8" />
          </motion.a>
        );
      })}
    </div>
  );
}
