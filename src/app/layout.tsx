import type {Metadata,Viewport} from "next";
import "./globals.css";
export const metadata:Metadata={title:"Formless — Make something out of nothing",description:"A browser-based generative art studio. Eight procedural modes, live controls, PNG export. Runs entirely in your browser.",openGraph:{title:"Formless",description:"Make something out of nothing."}};
export const viewport:Viewport={width:"device-width",initialScale:1,viewportFit:"cover"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
