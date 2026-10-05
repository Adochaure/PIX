import Navbar from "../components/Navbar";

export default function DocsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-12 text-black">
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-black/60">Documentation</p>
        <h1 className="mb-4 text-4xl font-bold">pix-icons-lib</h1>
        <p className="mb-10 max-w-2xl text-black/70">
          Install the React icon library, then render any supported icon with the <code>Icon</code> component.
        </p>

        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold">Installation</h2>
          <pre className="overflow-x-auto border border-[color:var(--app-border)] bg-[#2d2d2d] p-4 text-sm text-white"><code>npm install pix-icons-lib</code></pre>
        </section>

        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold">Basic usage</h2>
          <pre className="overflow-x-auto border border-[color:var(--app-border)] bg-[#2d2d2d] p-4 text-sm text-white"><code>{`"use client";\n\nimport { Icon } from "pix-icons-lib";\n\nexport default function Example() {\n  return <Icon name="github" className="size-8" color="#7c3aed" />;\n}`}</code></pre>
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-semibold">Props</h2>
          <p className="text-black/70"><code>name</code> selects the icon, <code>className</code> controls its size, and the optional <code>color</code> prop applies a single color to the artwork.</p>
        </section>
      </main>
    </div>
  );
}
