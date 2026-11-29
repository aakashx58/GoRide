import type {Metadata} from 'next';
import './globals.css';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: 'GoRide — Ride-Hailing Live Map',
  description: 'See the rides around you live. Tap anywhere on the city to set where you are going, then hold to book.',
  openGraph: {
    title: 'GoRide — Ride-Hailing Live Map',
    description: 'See the rides around you live. Tap anywhere on the city to set where you are going, then hold to book.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GoRide — Ride-Hailing Live Map',
    description: 'See the rides around you live. Tap anywhere on the city to set where you are going, then hold to book.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
