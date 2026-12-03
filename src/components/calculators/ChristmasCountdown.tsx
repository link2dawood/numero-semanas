"use client";

import { useEffect, useState } from "react";
import { isoWeek, capitalize, weekdayName } from "@/lib/weeks";

type CountdownData = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  targetYear: number;
  targetDate: Date;
};

function getNextChristmas(): Date {
  const now = new Date();
  const year = now.getFullYear();
  const christmas = new Date(year, 11, 25, 0, 0, 0); // December 25

  // If Christmas has passed this year, target next year
  if (now > christmas) {
    return new Date(year + 1, 11, 25, 0, 0, 0);
  }
  return christmas;
}

function calculateCountdown(target: Date): CountdownData {
  const now = new Date();
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      targetYear: target.getFullYear(),
      targetDate: target,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return {
    days,
    hours,
    minutes,
    seconds,
    targetYear: target.getFullYear(),
    targetDate: target,
  };
}

export default function ChristmasCountdown() {
  const [countdown, setCountdown] = useState<CountdownData | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const target = getNextChristmas();
    setCountdown(calculateCountdown(target));

    const interval = setInterval(() => {
      const newTarget = getNextChristmas();
      setCountdown(calculateCountdown(newTarget));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!mounted || !countdown) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-olive border-t-transparent"></div>
      </div>
    );
  }

  const { week, year } = isoWeek(countdown.targetDate);

  return (
    <div className="space-y-6">
      {/* Main Countdown */}
      <div className="rounded-2xl border border-red-200 bg-gradient-to-br from-red-50 to-green-50 p-8 text-center">
        <h2 className="mb-2 text-lg font-medium text-red-800">
          Cuenta atras hasta
        </h2>
        <p className="mb-6 text-4xl font-bold text-forest-dark sm:text-5xl">
          Navidad {countdown.targetYear}
        </p>

        <div className="grid grid-cols-4 gap-3 sm:gap-6">
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-4xl font-bold text-forest-dark sm:text-5xl">
              {countdown.days}
            </p>
            <p className="text-sm text-muted">
              {countdown.days === 1 ? "dia" : "dias"}
            </p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-4xl font-bold text-forest-dark sm:text-5xl">
              {String(countdown.hours).padStart(2, "0")}
            </p>
            <p className="text-sm text-muted">
              {countdown.hours === 1 ? "hora" : "horas"}
            </p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-4xl font-bold text-forest-dark sm:text-5xl">
              {String(countdown.minutes).padStart(2, "0")}
            </p>
            <p className="text-sm text-muted">
              {countdown.minutes === 1 ? "minuto" : "minutos"}
            </p>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <p className="text-4xl font-bold text-olive-dark sm:text-5xl">
              {String(countdown.seconds).padStart(2, "0")}
            </p>
            <p className="text-sm text-muted">
              {countdown.seconds === 1 ? "segundo" : "segundos"}
            </p>
          </div>
        </div>
      </div>

      {/* Target Date Info */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-forest-dark">
          Fecha de Navidad
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-white p-4">
            <p className="text-sm text-muted">Fecha</p>
            <p className="text-lg font-semibold text-forest-dark">
              25 de diciembre de {countdown.targetYear}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-white p-4">
            <p className="text-sm text-muted">Dia de la semana</p>
            <p className="text-lg font-semibold text-forest-dark">
              {capitalize(weekdayName(countdown.targetDate))}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-white p-4">
            <p className="text-sm text-muted">Semana ISO</p>
            <p className="text-lg font-semibold text-forest-dark">
              Semana {week} de {year}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Facts */}
      <div className="rounded-2xl border border-border bg-cream/50 p-6">
        <h3 className="mb-3 text-lg font-semibold text-forest-dark">
          Datos rapidos
        </h3>
        <ul className="space-y-2 text-muted">
          <li className="flex items-start gap-2">
            <span className="mt-1 text-red-600">•</span>
            <span>
              Faltan <strong>{countdown.days}</strong> dias completos para Navidad.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 text-green-600">•</span>
            <span>
              Eso equivale a aproximadamente{" "}
              <strong>{Math.floor(countdown.days / 7)}</strong> semanas y{" "}
              <strong>{countdown.days % 7}</strong> dias.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 text-red-600">•</span>
            <span>
              La Navidad {countdown.targetYear} cae en{" "}
              <strong>{capitalize(weekdayName(countdown.targetDate))}</strong>.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1 text-green-600">•</span>
            <span>
              El 25 de diciembre es festivo nacional en Espana.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
