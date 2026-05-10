import { Award, Download, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { certificates, currentUser } from "@/lib/mockData";
import { formatDate } from "@/lib/utils";

export default function CertificatesPage() {
  return (
    <AppShell>
      <PageHeader
        title="Certifications"
        subtitle="Verifiable, downloadable certificates with QR codes for easy verification."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {certificates.map((cert) => (
          <Card key={cert.id} className="overflow-hidden">
            <div className="relative bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 p-6 text-white">
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 0%, rgba(249,115,22,.5) 0, transparent 35%), radial-gradient(circle at 80% 100%, rgba(249,115,22,.4) 0, transparent 40%)",
              }} />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-brand-300">
                    <Award className="h-5 w-5" />
                    <span className="text-xs font-semibold uppercase tracking-widest">
                      Certificate of Completion
                    </span>
                  </div>
                  <Badge tone="brand">Acme Corp</Badge>
                </div>
                <p className="mt-6 text-sm text-white/70">This certifies that</p>
                <p className="mt-1 text-2xl font-bold">
                  {currentUser.firstName} {currentUser.lastName}
                </p>
                <p className="mt-3 text-sm text-white/70">has successfully completed</p>
                <p className="mt-1 text-lg font-semibold">{cert.courseTitle}</p>

                <div className="mt-6 flex items-end justify-between text-xs text-white/70">
                  <div>
                    <p className="text-white">Issued</p>
                    <p>{formatDate(cert.issuedAt)}</p>
                  </div>
                  <div>
                    <p className="text-white">Expires</p>
                    <p>{formatDate(cert.expiresAt)}</p>
                  </div>
                  <div>
                    <p className="text-white">Serial</p>
                    <p className="font-mono">{cert.serial}</p>
                  </div>
                </div>
              </div>
            </div>
            <CardBody className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-ink-500">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Verifiable at /verify/{cert.serial}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4" /> PDF
                </Button>
                <Button size="sm">Share to LinkedIn</Button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
