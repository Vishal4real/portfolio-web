import { Code2, Mail } from "lucide-react";
import { Footer } from "./ui/footer";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import info from "@/app/constants/info";
import link from "@/app/constants/link";

const FooterSection = () => {
  return (
    <div className="w-full">
      <Footer
        logo={<Code2 className="h-7 w-7 text-blue-400" aria-hidden="true" />}
        brandName="Vishal Vishwakarma"
        socialLinks={[
          {
            icon: <Mail className="h-4 w-4" aria-hidden="true" />,
            href: `mailto:${info.mail}`,
            label: "Email",
          },
          {
            icon: <FaGithub className="h-4 w-4" aria-hidden="true" />,
            href: info.github,
            label: "GitHub",
          },
          {
            icon: <FaLinkedin className="h-4 w-4" aria-hidden="true" />,
            href: info.linkedin,
            label: "LinkedIn",
          },
        ]}
        mainLinks={link}
        copyright={{
          text: `© ${new Date().getFullYear()} Vishal Vishwakarma`,
          license: "Frontend Engineer • Pune, India",
        }}
      />
    </div>
  );
};

export default FooterSection;
