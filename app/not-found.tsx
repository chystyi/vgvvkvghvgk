import Link from "next/link";

export default function NotFound() {
  return (
    <section className="border-b border-line">
      <div className="wrap flex min-h-[60vh] flex-col justify-center py-24">
        <p className="font-mono text-[14px] text-muted">404</p>
        <h1 className="mt-6 text-h1 font-medium">Сторінку не знайдено</h1>
        <p className="mt-5 max-w-[480px] text-lead text-muted">Можливо, її перенесли або в посиланні помилка.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            На головну
          </Link>
          <Link href="/kontakty" className="btn-secondary">
            Зв’язатися з нами
          </Link>
        </div>
      </div>
    </section>
  );
}
