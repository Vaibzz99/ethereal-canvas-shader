import { Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
  ];

  const footerLinks = {
    Quick: [
      { name: "About", href: "#about" },
      { name: "Societies", href: "#societies" },
      { name: "Events", href: "#events" },
      { name: "Team", href: "#team" },
    ],
    Resources: [
      { name: "Blog", href: "#" },
      { name: "Newsletter", href: "#" },
      { name: "Documentation", href: "#" },
      { name: "Research", href: "#" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "Disclaimer", href: "#" },
    ],
  };

  return (
    <footer className="relative bg-card/50 backdrop-blur-sm border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center glow-effect">
                  <span className="text-xl font-bold text-primary-foreground">IEEE</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">IEEE Student Branch</h3>
                  <p className="text-xs text-muted-foreground">Advancing Technology for Humanity</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                Empowering students to innovate, collaborate, and excel in the field of technology and engineering.
              </p>
              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center hover:bg-primary/20 transition-colors group"
                  >
                    <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links Sections */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-sm font-bold text-foreground mb-4">{category} Links</h4>
                <ul className="space-y-2">
                  {links.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-border">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground text-center md:text-left">
                © {currentYear} IEEE Student Branch. All rights reserved.
              </p>
              <p className="text-sm text-muted-foreground text-center md:text-right">
                Made with ❤️ by IEEE Team
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
