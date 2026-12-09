import CustomerShell from "../components/CustomerShell";
export const metadata = {
  title: "Your requests",
  robots: { index: false, follow: false, nosnippet: true },
  referrer: "no-referrer",
  alternates: { canonical: null },
  openGraph: {
    title: "Your SellMySlabs account",
    description: "Sign in to view your private requests and offers.",
  },
};
export default function Layout({ children }) {
  return <CustomerShell section="account">{children}</CustomerShell>;
}
