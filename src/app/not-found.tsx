// Var olmayan sayfa ve etkinliklerde gösterilir.
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="page-narrow">
      <h1>Aradığınız sayfa bulunamadı</h1>
      <p className="lead">
        Bağlantı hatalı olabilir ya da etkinlik artık mevcut olmayabilir.
      </p>
      <Link href="/" className="button">
        Etkinliklere dön
      </Link>
    </div>
  );
}
