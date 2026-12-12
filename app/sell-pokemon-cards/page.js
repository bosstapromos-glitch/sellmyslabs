import SellerGuide from "../components/SellerGuide";
import { guides, publicMetadata } from "../../lib/search";

const guide = guides.pokemon;
export const metadata = publicMetadata(guide.path, guide.title, guide.description);

export default function Page() {
  return <SellerGuide guide={guide} />;
}
