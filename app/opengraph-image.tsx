import { SocialCard, socialAlt, socialContentType, socialSize } from "@/lib/social-card";

export const alt = socialAlt;
export const size = socialSize;
export const contentType = socialContentType;

export default function OpenGraphImage() {
  return SocialCard();
}
