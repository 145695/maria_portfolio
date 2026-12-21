import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Teaching", href: "#teaching" },
  { name: "Contacts", href: "#contacts" },
];

export const Navbar = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scrolling under the menu when open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const handleClick = (e, href) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(href);
    setIsMenuOpen(false);
  };

  return (
      <nav
          className={cn(
              "fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-background/90 backdrop-blur-md",
              isScrolled ? "py-3 shadow-xs" : "py-5"
          )}
      >
        <div className="container mx-auto flex items-center justify-between relative z-50">
          {/* Logo */}
          <a
              className="text-xl font-display text-primary flex items-center"
              href="#hero"
              onClick={(e) => handleClick(e, "#hero")}
          >
          <span className="relative z-10">
            <span className="text-glow text-foreground">Maria's</span> Portfolio
          </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
                <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleClick(e, item.href)}
                    className="text-foreground/80 hover:text-primary transition-colors duration-300 text-lg"
                >
                  {item.name}
                </a>
            ))}
          </div>

          {/* Mobile Toggle Button */}
          <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="md:hidden p-2 text-foreground relative z-50"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div
            className={cn(
                "fixed inset-0 w-screen h-screen bg-background z-40 flex flex-col items-center justify-center transition-all duration-300 md:hidden",
                isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            )}
        >
          <div className="flex flex-col space-y-8 text-center">
            {navItems.map((item) => (
                <a
                    key={item.name}
                    href={item.href}
                    className="text-foreground text-2xl font-medium hover:text-primary transition-colors duration-300"
                    onClick={(e) => handleClick(e, item.href)}
                >
                  {item.name}
                </a>
            ))}
          </div>
        </div>
      </nav>
  );
};