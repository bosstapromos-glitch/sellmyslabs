import RequestDetail from "../RequestDetail";
import { notFound } from "next/navigation";
import {
  requireCustomer,
  customerRequestById,
} from "../../../lib/customer-account";
export const dynamic = "force-dynamic";
export default async function Page({ params }) {
  const { id } = await params;
  const identity = await requireCustomer(`/account/${encodeURIComponent(id)}`);
  if (!identity.emails.length) notFound();
  const request = await customerRequestById(identity, id);
  if (!request) notFound();
  return <RequestDetail request={request} id={id} />;
}
