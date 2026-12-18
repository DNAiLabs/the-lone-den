import { useEffect, useState } from "react";

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
const KEY = "den_install_dismissed";

/** Small dismissible "Add to home screen" bar, mobile only, hidden once installed or dismissed. */
export default function InstallPrompt() {
  const [show, setShow] = useState(false);
  const [deferred, setDeferred] = useState<BIPEvent | null>(null);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone;
    const mobile = window.matchMedia("(max-width: 768px)").matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    let dismissed = false;
    try { dismissed = !!localStorage.getItem(KEY); } catch { /* ignore */ }
    if (standalone || !mobile || dismissed) return;

    setIos(/iPhone|iPad|iPod/i.test(navigator.userAgent));
    const onBIP = (e: Event) => { e.preventDefault(); setDeferred(e as BIPEvent); };
    window.addEventListener("beforeinstallprompt", onBIP);
    const t = window.setTimeout(() => setShow(true), 4000);
    return () => { window.removeEventListener("beforeinstallprompt", onBIP); window.clearTimeout(t); };
  }, []);

  const dismiss = () => {
    setShow(false);
    try { localStorage.setItem(KEY, "1"); } catch { /* ignore */ }
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice.catch(() => null);
    dismiss();
  };

  if (!show) return null;
  return (
    <div className="fixed inset-x-3 bottom-[76px] md:bottom-3 z-[60] border border-gold/50 bg-black/95 backdrop-blur px-4 py-3 shadow-lg flex items-center gap-3" style={{ marginBottom: "env(safe-area-inset-bottom)" }} role="dialog" aria-label="Install The Lone Den">
      <img src={`${import.meta.env.BASE_URL}icons/icon-192.png`} alt="" className="h-10 w-10 shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="font-display text-[11px] tracking-[0.2em] text-foreground">ADD THE LONE DEN TO YOUR HOME SCREEN</p>
        <p className="text-[11px] text-muted-foreground mt-0.5">
          {deferred ? "Opens like an app. No app store." : ios ? "Tap Share, then “Add to Home Screen”." : "Open your browser menu, then “Add to Home screen”."}
        </p>
      </div>
      {deferred && (
        <button onClick={install} className="bg-gold text-black font-display text-[10px] tracking-[0.3em] px-3 py-2 shrink-0">ADD</button>
      )}
      <button onClick={dismiss} aria-label="Dismiss" className="text-muted-foreground hover:text-foreground text-lg leading-none px-1 shrink-0">×</button>
    </div>
  );
}
