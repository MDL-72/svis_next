import { messengerUrl } from "@/lib/content/inquiry";

export default function Messenger() {
  return (
    <a href={messengerUrl} target="_blank" rel="noopener noreferrer" className="fixed bottom-4 right-4 z-50 rounded-md bg-[#15133c] px-5 py-3 text-sm font-semibold text-white shadow-md">
      Message SVIS on Messenger
    </a>
  );
}
