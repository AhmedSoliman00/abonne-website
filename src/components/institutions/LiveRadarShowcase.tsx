'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Bus,
  CheckCircle2,
  Lock,
  Radio,
  School,
  UserCheck,
  Users,
} from 'lucide-react';

export interface RadarVehicleItem {
  id: string;
  type: 'internal' | 'external';
  code: string;
  driver: string;
  eta: string;
  students: string;
}

export interface LiveRadarCopy {
  eyebrow: string;
  headline: string;
  subheadline: string;
  fleetTab: string;
  linkTab: string;
  fleetSummary: string;
  linkSummary: string;
  scopeBadge: string;
  internalBadge: string;
  externalBadge: string;
  campusLabel: string;
  metrics: {
    vehiclesLabel: string;
    studentsLabel: string;
    tripsLabel: string;
  };
  queueTitle: string;
  queueStudent: string;
  queueParent: string;
  approveBtn: string;
  approvedBtn: string;
  noAutoAssignNote: string;
  linkEmptyQueueNote: string;
  vehicles: RadarVehicleItem[];
}

interface LiveRadarShowcaseProps {
  locale: 'ar' | 'en';
  copy: LiveRadarCopy;
}

const RADAR_COORDS: Record<
  string,
  { left: string; top: string; driftX: number; driftY: number }
> = {
  'int-1': { left: '26%', top: '30%', driftX: 12, driftY: 8 },
  'int-2': { left: '72%', top: '26%', driftX: -10, driftY: 10 },
  'ext-1': { left: '22%', top: '70%', driftX: 10, driftY: -9 },
  'ext-2': { left: '74%', top: '68%', driftX: -12, driftY: -8 },
};

export function LiveRadarShowcase({ locale, copy }: LiveRadarShowcaseProps) {
  const [mode, setMode] = useState<'fleet' | 'link'>('fleet');
  const [queueApproved, setQueueApproved] = useState(false);
  const prefersReduced = useReducedMotion();

  const isFleet = mode === 'fleet';
  const visibleVehicles = isFleet
    ? copy.vehicles
    : copy.vehicles.filter((v) => v.type === 'external');

  const activeVehiclesCount = visibleVehicles.length;
  const linkedStudentsCount = isFleet ? (queueApproved ? 38 : 37) : 5;
  const liveTripsCount = visibleVehicles.length;

  const formatNum = (n: number) =>
    n.toLocaleString(locale === 'ar' ? 'ar-EG' : 'en-US');

  return (
    <section
      id="live-radar"
      className="relative bg-[#fcfaf8] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FB6602]/12 px-3.5 py-1 text-xs font-extrabold text-[#c25319]">
            <Radio className="h-3.5 w-3.5 text-[#FB6602]" />
            <span>{copy.eyebrow}</span>
          </span>
          <h2 className="mt-3 text-2xl font-black text-[#051D3F] sm:text-4xl">
            {copy.headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2c4059]/80 sm:text-base">
            {copy.subheadline}
          </p>
        </div>

        {/* Fleet / Link Switcher Tabs */}
        <div className="mt-9 flex justify-center">
          <div
            role="tablist"
            aria-label="Institution model"
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-[#051D3F]/12 bg-white p-1.5 shadow-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isFleet}
              onClick={() => setMode('fleet')}
              className={`rounded-xl px-5 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                isFleet
                  ? 'bg-[#051D3F] text-white shadow-md shadow-[#051D3F]/20'
                  : 'text-[#2c4059]/75 hover:text-[#051D3F]'
              }`}
            >
              {copy.fleetTab}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isFleet}
              onClick={() => setMode('link')}
              className={`rounded-xl px-5 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                !isFleet
                  ? 'bg-[#10B981] text-white shadow-md shadow-[#10B981]/25'
                  : 'text-[#2c4059]/75 hover:text-[#051D3F]'
              }`}
            >
              {copy.linkTab}
            </button>
          </div>
        </div>

        {/* Mode Summary + Main Interactive Grid */}
        <p className="mx-auto mt-5 max-w-2xl text-center text-xs font-bold leading-relaxed text-[#2c4059]/80 sm:text-sm">
          {isFleet ? copy.fleetSummary : copy.linkSummary}
        </p>

        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left/Start: Dark Navy Scoped Live Radar */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-[#051D3F]/20 bg-[#051D3F] p-5 text-white shadow-2xl shadow-[#051D3F]/20 sm:p-7 lg:col-span-7">
            {/* Radar Header & Scope Pill */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300">
                <Lock className="h-3.5 w-3.5" />
                <span>{copy.scopeBadge}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold">
                {isFleet && (
                  <span className="inline-flex items-center gap-1.5 text-white/90">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FB6602]" />
                    {copy.internalBadge}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-white/90">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                  {copy.externalBadge}
                </span>
              </div>
            </div>

            {/* Interactive Concentric Radar Canvas */}
            <div className="relative mx-auto my-6 aspect-[4/3] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#072652]/80">
              {/* Concentric Range Circles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[84%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[54%] w-[41%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/8"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-white/8"
              />

              {/* Rotating Radar Sweep Beam */}
              {!prefersReduced && (
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    background:
                      'conic-gradient(from 0deg, rgba(16,185,129,0.22) 0deg, rgba(251,102,2,0.12) 28deg, transparent 70deg, transparent 360deg)',
                  }}
                />
              )}

              {/* Central School Campus Pin */}
              <div className="absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-white/80 bg-[#051D3F] text-[#FB6602] shadow-lg shadow-[#FB6602]/30">
                  <School className="h-5 w-5" />
                </div>
                <span className="mt-1 rounded-full bg-[#051D3F]/90 px-2.5 py-0.5 text-[10px] font-extrabold text-white ring-1 ring-white/20">
                  {copy.campusLabel}
                </span>
              </div>

              {/* Live Moving Vehicle Markers */}
              {visibleVehicles.map((vehicle, idx) => {
                const coord = RADAR_COORDS[vehicle.id] ?? {
                  left: '30%',
                  top: '35%',
                  driftX: 8,
                  driftY: 8,
                };
                const isInternal = vehicle.type === 'internal';

                return (
                  <motion.div
                    key={vehicle.id}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.7 }}
                    animate={
                      prefersReduced
                        ? { opacity: 1, scale: 1 }
                        : {
                            opacity: 1,
                            scale: 1,
                            x: [0, coord.driftX, -coord.driftX / 2, 0],
                            y: [0, coord.driftY, -coord.driftY / 2, 0],
                          }
                    }
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : {
                            opacity: { duration: 0.3 },
                            scale: { duration: 0.3 },
                            x: {
                              duration: 5 + idx * 0.9,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            },
                            y: {
                              duration: 6 + idx * 0.7,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            },
                          }
                    }
                    style={{ left: coord.left, top: coord.top }}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="flex flex-col items-center">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white shadow-md ${
                          isInternal ? 'bg-[#FB6602]' : 'bg-[#10B981]'
                        }`}
                      >
                        <Bus className="h-3.5 w-3.5 text-white" />
                      </span>
                      <span className="mt-1 whitespace-nowrap rounded-md bg-[#051D3F]/90 px-1.5 py-0.5 text-[10px] font-bold text-white/95 ring-1 ring-white/15">
                        {vehicle.code}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Live Scoped Metrics Footer */}
            <div className="relative z-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-center">
              <div className="rounded-xl bg-white/5 px-2 py-2.5">
                <p className="text-xl font-black text-[#FB6602] sm:text-2xl">
                  {formatNum(activeVehiclesCount)}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-white/75">
                  {copy.metrics.vehiclesLabel}
                </p>
              </div>
              <div className="rounded-xl bg-white/5 px-2 py-2.5">
                <p className="text-xl font-black text-emerald-400 sm:text-2xl">
                  {formatNum(linkedStudentsCount)}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-white/75">
                  {copy.metrics.studentsLabel}
                </p>
              </div>
              <div className="rounded-xl bg-white/5 px-2 py-2.5">
                <p className="text-xl font-black text-white sm:text-2xl">
                  {formatNum(liveTripsCount)}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-white/75">
                  {copy.metrics.tripsLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Right/End: Active Vehicle List + Manual Linking Queue */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            {/* Active Vehicles Card */}
            <div className="rounded-[2rem] border border-[#051D3F]/10 bg-white p-5 shadow-lg shadow-[#051D3F]/5 sm:p-6">
              <div className="space-y-3">
                {visibleVehicles.map((vehicle) => {
                  const isInternal = vehicle.type === 'internal';
                  return (
                    <div
                      key={vehicle.id}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-[#2c4059]/10 bg-[#fcfaf8] p-3.5"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white ${
                            isInternal ? 'bg-[#FB6602]' : 'bg-[#10B981]'
                          }`}
                        >
                          <Bus className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-black text-[#051D3F]">
                            {vehicle.code}
                          </p>
                          <p className="text-xs font-medium text-[#2c4059]/75">
                            {vehicle.driver}
                          </p>
                        </div>
                      </div>
                      <div className="text-end">
                        <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
                          {vehicle.eta}
                        </span>
                        <p className="mt-1 flex items-center justify-end gap-1 text-[11px] font-semibold text-[#2c4059]/65">
                          <Users className="h-3 w-3" />
                          <span>{vehicle.students}</span>
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Manual Parent Linking Queue */}
            <div className="rounded-[2rem] border border-[#FB6602]/25 bg-gradient-to-br from-white to-[#fff7ee] p-5 shadow-lg shadow-[#051D3F]/5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-black text-[#051D3F]">
                <UserCheck className="h-4 w-4 text-[#FB6602]" />
                <span>{copy.queueTitle}</span>
              </div>

              {isFleet ? (
                <div className="mt-4 space-y-3">
                  <div className="rounded-2xl border border-[#051D3F]/10 bg-white p-3.5">
                    <p className="text-sm font-black text-[#051D3F]">
                      {copy.queueStudent}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#2c4059]/75">
                      {copy.queueParent}
                    </p>
                    <button
                      type="button"
                      onClick={() => setQueueApproved((prev) => !prev)}
                      className={`mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                        queueApproved
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-[#FB6602] text-white shadow-sm hover:bg-[#e25b00]'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        {queueApproved ? copy.approvedBtn : copy.approveBtn}
                      </span>
                    </button>
                  </div>
                  <p className="text-[11px] font-semibold leading-relaxed text-[#2c4059]/75">
                    {copy.noAutoAssignNote}
                  </p>
                </div>
              ) : (
                <div className="mt-4 rounded-2xl border border-emerald-500/25 bg-emerald-50/70 p-4">
                  <p className="text-xs font-bold leading-relaxed text-emerald-900">
                    {copy.linkEmptyQueueNote}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

