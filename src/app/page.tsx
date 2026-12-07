import { redirect } from "next/navigation";

/**
 * The Growth Navigate startup-tools directory ships as a single self-contained
 * document at /index.html (see public/index.html + public/style.css).
 * The root route redirects there so the preview renders the real product.
 */
export default function Home() {
  redirect("/index.html");
}
