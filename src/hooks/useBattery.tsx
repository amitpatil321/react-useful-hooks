import { useEffect, useState } from "react";

export const useBattery = () => {
  const [battery, setBattery] = useState<BatteryManager | null>(null);
  const [state, setState] = useState({
    charging: false,
    level: 100,
  });

  useEffect(() => {
    let mounted = true;
    let bm: BatteryManager | null = null;

    const init = async () => {
      if (!navigator.getBattery) return;

      bm = await navigator.getBattery();
      if (!mounted) return;

      setBattery(bm);
      setState({
        charging: bm.charging,
        level: bm.level * 100,
      });

      const handleChargingChange = () => {
        console.log("Charging status changed");
        setState((prev) => ({
          ...prev,
          charging: bm?.charging ?? false,
        }));
      };

      const handleLevelChange = () => {
        console.log("Charging level changed");
        setState((prev) => ({
          ...prev,
          level: (bm?.level ?? 0) * 100,
        }));
      };

      bm.addEventListener("chargingchange", handleChargingChange);
      bm.addEventListener("levelchange", handleLevelChange);

      // Cleanup inside init, but returned below
      return () => {
        bm?.removeEventListener("chargingchange", handleChargingChange);
        bm?.removeEventListener("levelchange", handleLevelChange);
      };
    };

    let cleanup: null | (() => void) = null;

    init().then((c) => {
      cleanup = c || null;
    });

    return () => {
      mounted = false;
      cleanup?.();
    };
  }, []);

  return {
    charging: state.charging,
    level: state.level,
    chargingTime: battery?.chargingTime ?? null,
    dischargingTime: battery?.dischargingTime ?? null,
  };
};

export default useBattery;
