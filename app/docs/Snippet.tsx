import CopyButton from "../components/CopyButton";

export default function Snippet({ code, label }: { code: string; label: string }) {
  return (
    <div className="flex min-w-0 items-start gap-2 bg-[var(--ink)] p-3 text-white">
      <pre className="min-w-0 flex-1 p-1.5 leading-relaxed"><code>{code}</code></pre>
      <CopyButton key={code} text={code} label={`Copy ${label}`}
        className="grid shrink-0 place-items-center bg-white/10 hover:bg-white/20" />
    </div>
  );
}
