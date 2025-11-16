import { inter } from "@/app/ui/fonts";
import "@/app/ui/global.css";
// import { ClickToComponent } from "click-to-react-component";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {/* <ClickToComponent /> */}
        {children}
      </body>
    </html>
  );
}
