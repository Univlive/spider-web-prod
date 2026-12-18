import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Building2,
  Inbox,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@app/providers/AuthProvider";
import { Button } from "@shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@shared/ui/card";
import { Badge } from "@shared/ui/badge";
import { Input } from "@shared/ui/input";
import { Label } from "@shared/ui/label";
import { Textarea } from "@shared/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@shared/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@shared/ui/table";

type InquiryStatus = "NEW" | "CONTACTED" | "CONVERTED" | "ARCHIVED";

type InquiryRecord = {
  id: string;
  name: string;
  email: string;
  phone: string;
  institution: string;
  message: string;
  status: InquiryStatus;
  notes: string;
  source: string;
  createdAtIso: string;
  createdMs: number;
};

const STATUS_OPTIONS: { value: InquiryStatus; label: string }[] = [
  { value: "NEW", label: "New" },
  { value: "CONTACTED", label: "Contacted" },
  { value: "CONVERTED", label: "Converted" },
  { value: "ARCHIVED", label: "Archived" },
];

const STATUS_BADGE_CLASS: Record<InquiryStatus, string> = {
  NEW: "bg-amber-500/15 text-amber-700 border-amber-500/30 dark:text-amber-300",
  CONTACTED: "bg-blue-500/15 text-blue-700 border-blue-500/30 dark:text-blue-300",
  CONVERTED: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30 dark:text-emerald-300",
  ARCHIVED: "bg-muted text-muted-foreground border-border",
};

function formatDateTime(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminInquiries() {
  const { firebaseUser } = useAuth();
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [search, setSearch] = useState("");

  const [selected, setSelected] = useState<InquiryRecord | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [statusDraft, setStatusDraft] = useState<InquiryStatus>("NEW");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const authedFetch = useCallback(
    async (init: RequestInit = {}) => {
      if (!firebaseUser) throw new Error("Not authenticated");
      const token = await firebaseUser.getIdToken();
      const res = await fetch("/api/contact", {
        ...init,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          ...(init.headers || {}),
        },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || `Request failed (${res.status})`);
      }
      return data;
    },
    [firebaseUser]
  );

  const loadInquiries = useCallback(async () => {
    if (!firebaseUser) return;
    setLoading(true);
    try {
      const data = await authedFetch({ method: "GET" });
      setInquiries(Array.isArray(data?.inquiries) ? data.inquiries : []);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to load inquiries");
    } finally {
      setLoading(false);
    }
  }, [firebaseUser, authedFetch]);

  useEffect(() => {
    void loadInquiries();
  }, [loadInquiries]);

  const counts = useMemo(() => {
    const map: Record<string, number> = {
      ALL: inquiries.length,
      NEW: 0,
      CONTACTED: 0,
      CONVERTED: 0,
      ARCHIVED: 0,
    };
    for (const item of inquiries) {
      map[item.status] = (map[item.status] || 0) + 1;
    }
    return map;
  }, [inquiries]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((item) => {
      if (statusFilter !== "ALL" && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.institution.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
      );
    });
  }, [inquiries, statusFilter, search]);

  async function updateStatus(id: string, nextStatus: InquiryStatus) {
    try {
      await authedFetch({
        method: "PATCH",
        body: JSON.stringify({ id, status: nextStatus }),
      });
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
      );
      if (selected?.id === id) {
        setSelected((prev) => (prev ? { ...prev, status: nextStatus } : prev));
        setStatusDraft(nextStatus);
      }
      toast.success("Inquiry status updated");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to update status");
    }
  }

  function openDetail(item: InquiryRecord) {
    setSelected(item);
    setNoteDraft(item.notes || "");
    setStatusDraft(item.status);
  }

  async function saveDetail() {
    if (!selected) return;
    setSaving(true);
    try {
      await authedFetch({
        method: "PATCH",
        body: JSON.stringify({
          id: selected.id,
          status: statusDraft,
          notes: noteDraft.trim(),
        }),
      });
      setInquiries((prev) =>
        prev.map((item) =>
          item.id === selected.id ? { ...item, status: statusDraft, notes: noteDraft.trim() } : item
        )
      );
      toast.success("Inquiry updated");
      setSelected(null);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to save inquiry");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    try {
      await authedFetch({
        method: "DELETE",
        body: JSON.stringify({ id }),
      });
      setInquiries((prev) => prev.filter((item) => item.id !== id));
      if (selected?.id === id) setSelected(null);
      toast.success("Inquiry deleted");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to delete inquiry");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-bold text-foreground md:text-3xl">
            <Inbox className="h-7 w-7 text-primary" />
            Inquiries
            {counts.NEW > 0 && (
              <Badge className="bg-amber-500/15 text-amber-700 hover:bg-amber-500/20 dark:text-amber-300">
                {counts.NEW} New
              </Badge>
            )}
          </h1>
          <p className="mt-1 text-muted-foreground">
            Interest form submissions from the PrepareKaro landing page
          </p>
        </div>

        <Button
          variant="outline"
          className="gap-2 self-start"
          onClick={() => void loadInquiries()}
          disabled={loading}
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {[{ value: "ALL", label: "All" }, ...STATUS_OPTIONS].map((tab) => {
            const active = statusFilter === tab.value;
            return (
              <Button
                key={tab.value}
                type="button"
                variant={active ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter(tab.value)}
                className="gap-1.5"
              >
                {tab.label}
                <span className="rounded-full bg-background/20 px-1.5 py-0.5 text-[11px]">
                  {counts[tab.value] ?? 0}
                </span>
              </Button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search name, institute, phone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">
            {loading
              ? "Loading inquiries…"
              : `${filtered.length} inquir${filtered.length === 1 ? "y" : "ies"}`}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground">
              {inquiries.length === 0
                ? "No inquiries submitted yet."
                : "No inquiries match the current filter."}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Submitted</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Institution</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                        {formatDateTime(item.createdAtIso)}
                      </TableCell>
                      <TableCell>
                        <div className="space-y-0.5">
                          <p className="font-medium text-foreground">{item.name}</p>
                          <a
                            href={`mailto:${item.email}`}
                            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
                          >
                            <Mail className="h-3 w-3" /> {item.email}
                          </a>
                          <a
                            href={`tel:${item.phone}`}
                            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
                          >
                            <Phone className="h-3 w-3" /> {item.phone}
                          </a>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5 font-medium">
                          <Building2 className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                          <span>{item.institution}</span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <p className="line-clamp-2 text-sm text-muted-foreground">{item.message}</p>
                        {item.notes && (
                          <p className="mt-1 line-clamp-1 text-xs text-primary">
                            Note: {item.notes}
                          </p>
                        )}
                      </TableCell>
                      <TableCell>
                        <Select
                          value={item.status}
                          onValueChange={(v) => void updateStatus(item.id, v as InquiryStatus)}
                        >
                          <SelectTrigger className="h-8 w-[130px] text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {STATUS_OPTIONS.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {opt.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <Button variant="outline" size="sm" onClick={() => openDetail(item)}>
                            <MessageSquare className="mr-1.5 h-3.5 w-3.5" />
                            Details
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`Delete inquiry from ${item.name}`}
                            className="text-muted-foreground hover:text-destructive"
                            disabled={deletingId === item.id}
                            onClick={() => void handleDelete(item.id)}
                          >
                            {deletingId === item.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Trash2 className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between gap-2 pr-6">
              <span>{selected?.institution}</span>
              {selected && (
                <Badge variant="outline" className={STATUS_BADGE_CLASS[selected.status]}>
                  {STATUS_OPTIONS.find((o) => o.value === selected.status)?.label ??
                    selected.status}
                </Badge>
              )}
            </DialogTitle>
            <DialogDescription>
              Submitted {selected ? formatDateTime(selected.createdAtIso) : ""}
            </DialogDescription>
          </DialogHeader>

          {selected && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 rounded-lg border bg-muted/30 p-3 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs text-muted-foreground">Full Name</p>
                  <p className="font-medium">{selected.name}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <a
                    href={`tel:${selected.phone}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {selected.phone}
                  </a>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <a
                    href={`mailto:${selected.email}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {selected.email}
                  </a>
                </div>
              </div>

              <div className="space-y-1">
                <Label>Inquiry Message</Label>
                <p className="whitespace-pre-wrap rounded-lg border bg-muted/20 p-3 text-sm text-foreground">
                  {selected.message}
                </p>
              </div>

              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select
                  value={statusDraft}
                  onValueChange={(v) => setStatusDraft(v as InquiryStatus)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="inquiry-notes">Internal Follow-up Notes</Label>
                <Textarea
                  id="inquiry-notes"
                  rows={3}
                  placeholder="Add call summary, demo date, or follow-up notes…"
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Close
            </Button>
            <Button onClick={() => void saveDetail()} disabled={saving}>
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
