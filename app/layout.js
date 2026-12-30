import "@fontsource-variable/manrope";
import "@fontsource-variable/fraunces";
import "@fontsource/ibm-plex-mono/500.css";
import "./style.css";
export const metadata = {
  title: "Azan Latif | Full-stack developer",
  description:
    "Web, AI and mobile projects by Azan Latif, a software engineering student in Azad Kashmir.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
