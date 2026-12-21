import { useState } from "react";
import { MapPin, Mail, Phone, Send, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { StickOn } from "./StickOn";
const GITHUB_ICON =
    "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/github.svg";
const LINKEDIN_ICON =
    "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/linkedin.svg";
const INSTAGRAM_ICON =
    "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/instagram.svg";

const BrandIcon = ({ url, className = "h-5 w-5" }) => (
    <span
        aria-hidden="true"
        className={cn("inline-block shrink-0 bg-current", className)}
        style={{
          WebkitMaskImage: `url(${url})`,
          maskImage: `url(${url})`,
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
        }}
    />
);

export const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true); // Start loading state immediately when clicked

    const formData = new FormData(event.target);
    formData.append("access_key", "f84e0b5e-33ef-49e1-b33a-b816b92cd51d");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Message sent successfully!", {
          description:
              "Thanks for reaching out! I'll get back to you as soon as possible.",
        });
        event.target.reset();
      } else {
        toast.error("Failed to send message. Please try again later.");
      }
    } catch (error) {
      toast.error("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false); // Reset button state after completion
    }
  };

  return (

      <div className="flex flex-col gap-8">
        <p className="text-ink-soft">
          Have a project in mind or want to collaborate? Feel free to reach out. I'm
          always open to new opportunities and collaborations.
        </p>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* ---- left: contact info, like scribbles in the margin ---- */}
          <div className="flex flex-col gap-5">
            <h3 className="font-display text-xl text-ink">Contact Information</h3>

            <div className="flex flex-col gap-4">
              {/* Email */}
              <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <Mail className="h-5 w-5" />
              </span>
                <div>
                  <h4 className="text-sm font-semibold text-ink">Email</h4>
                  <a
                      href="mailto:maria.boukhelfa.dev@gmail.com"
                      className="text-sm text-ink-soft transition-colors hover:text-primary"
                  >
                    maria.boukhelfa.dev@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <Phone className="h-5 w-5" />
              </span>
                <div>
                  <h4 className="text-sm font-semibold text-ink">Phone</h4>
                  <a
                      href="tel:+213541469952"
                      className="text-sm text-ink-soft transition-colors hover:text-primary"
                  >
                    +213 541 469 952
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" />
              </span>
                <div>
                  <h4 className="text-sm font-semibold text-ink">Location</h4>
                  <span className="text-sm text-ink-soft">Algeria</span>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="pt-2">
              <h4 className="mb-3 text-sm font-semibold text-ink">Connect with me</h4>
              <div className="flex items-center gap-4 text-ink">
                <a
                    href="https://www.linkedin.com/in/maria-boukhelfa-5b0b8333a"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="transition-colors hover:text-primary"
                >
                  <BrandIcon url={LINKEDIN_ICON} className="h-5 w-5" />
                </a>
                <a
                    href="https://www.instagram.com/maria_learn_cs"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="transition-colors hover:text-primary"
                >
                  <BrandIcon url={INSTAGRAM_ICON} className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* ---- right: the note they fill in ---- */}
          <StickOn>
          <div className="paper-card relative p-6 sm:p-7">
            {/* tape at the top */}
            <span className="stick-tape absolute -top-2.5 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-2deg] bg-white/60 shadow-sm backdrop-blur-[1px]" />

            <h3 className="mb-4 font-display text-xl text-ink">Send a Message</h3>

            <form className="flex flex-col gap-4" onSubmit={onSubmit}>
              <div>
                <label
                    htmlFor="name"
                    className="mb-1 block text-sm font-medium text-ink"
                >
                  Name
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your Name"
                    className="w-full rounded-md border border-ink/20 bg-white/60 px-4 py-2.5 text-ink placeholder-ink/40 focus:outline-hidden focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    required
                />
              </div>

              <div>
                <label
                    htmlFor="email"
                    className="mb-1 block text-sm font-medium text-ink"
                >
                  Your Email
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Your Email"
                    className="w-full rounded-md border border-ink/20 bg-white/60 px-4 py-2.5 text-ink placeholder-ink/40 focus:outline-hidden focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    required
                />
              </div>

              <div>
                <label
                    htmlFor="message"
                    className="mb-1 block text-sm font-medium text-ink"
                >
                  Your Message
                </label>
                <textarea
                    id="message"
                    name="message"
                    placeholder="Hello, I'd like to talk about..."
                    rows={4}
                    className="w-full resize-none rounded-md border border-ink/20 bg-white/60 px-4 py-2.5 text-ink placeholder-ink/40 focus:outline-hidden focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    required
                />
              </div>

              <button
                  type="submit"
                  disabled={isSubmitting}
                  className={cn(
                      "cosmic-button flex w-full items-center justify-center gap-2",
                      isSubmitting && "cursor-not-allowed opacity-70"
                  )}
              >
                {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                ) : (
                    <>
                      <Send size={16} />
                      <span>Send Message</span>
                    </>
                )}
              </button>
            </form>
          </div>
          </StickOn>
        </div>
      </div>

  );
};