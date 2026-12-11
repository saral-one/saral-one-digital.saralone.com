"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  LayoutDashboard,
  Calendar,
  MapPin,
  Search,
  Globe,
  MessageSquare,
  CheckCircle2,
  Clock,
  Sparkles,
  Star,
  Building2,
  Lock,
} from "lucide-react";

type TabId = "overview" | "calendar" | "gbp" | "seo";

const tabs: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "calendar", label: "Content Calendar", icon: Calendar },
  { id: "gbp", label: "GBP & Reviews", icon: MapPin },
  { id: "seo", label: "Local SEO", icon: Search },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function DashboardMockup() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease }}
      className="overflow-hidden rounded-[24px] border border-[#E8ECF3] bg-white shadow-[0_24px_60px_-15px_rgba(10,31,77,0.14),0_8px_24px_-8px_rgba(15,23,42,0.06)]"
      aria-label="Interactive preview of the Saral Digital workspace"
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-[#E8ECF3] bg-[#F7F9FC] px-3 py-2.5 sm:px-5 sm:py-3">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#CBD5E1]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#CBD5E1]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#0A1F4D]/40" />
          <span className="ml-1 inline-flex min-w-0 items-center gap-1.5 rounded-[8px] border border-[#E8ECF3] bg-white px-2 py-1 font-mono text-[10px] text-[#4B5563] shadow-2xs sm:ml-2 sm:px-2.5 sm:text-[11px]">
            <Lock className="h-2.5 w-2.5 shrink-0 text-[#0A1F4D]" aria-hidden="true" />
            <span className="truncate">digital.saralone.com/workspace</span>
          </span>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-[8px] border border-[#E8ECF3] bg-[#EEF2FA] px-2.5 py-1 text-[11px] font-semibold text-[#0A1F4D] sm:inline-flex">
          <Building2 className="h-3 w-3" aria-hidden="true" />
          Illustrative Product View
        </span>
      </div>

      {/* Workspace Tabs */}
      <div
        role="tablist"
        aria-label="Dashboard preview sections"
        className="flex gap-1.5 overflow-x-auto border-b border-[#E8ECF3] bg-white px-4 pt-2.5 sm:px-5"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-t-[10px] border-b-2 px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? "border-[#0A1F4D] bg-[#EEF2FA]/60 text-[#0A1F4D]"
                  : "border-transparent text-[#7D8796] hover:bg-[#F7F9FC] hover:text-[#111827]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="bg-[#F7F9FC]/75 p-4 sm:p-6">
        {activeTab === "overview" && (
          <motion.div
            key="overview"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease }}
            className="space-y-4"
          >
            {/* Connected Channels Row */}
            <div className="rounded-[18px] border border-[#E8ECF3] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
              <div className="flex items-center justify-between gap-2">
                <p className="font-heading text-xs font-bold tracking-tight text-[#111827] sm:text-sm">
                  Connected Digital Channels
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  4 Channels Linked
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-2.5 min-[375px]:grid-cols-2 sm:grid-cols-4">
                {[
                  { name: "Google Business", status: "Active", icon: MapPin },
                  { name: "Instagram", status: "Active", icon: Sparkles },
                  { name: "Facebook Page", status: "Active", icon: MessageSquare },
                  { name: "Business Website", status: "Published", icon: Globe },
                ].map((ch, idx) => {
                  const ChIcon = ch.icon;
                  return (
                    <motion.div
                      key={ch.name}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: prefersReducedMotion ? 0 : 0.06 + idx * 0.05,
                        ease,
                      }}
                      className="rounded-[14px] border border-[#E8ECF3] bg-[#F7F9FC] p-3 transition-colors hover:border-[#0A1F4D]/25 hover:bg-white"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="flex h-6 w-6 items-center justify-center rounded-[8px] bg-[#0A1F4D] text-white">
                          <ChIcon className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-[6px] bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                          <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                          {ch.status}
                        </span>
                      </div>
                      <p className="mt-2 truncate text-xs font-semibold text-[#111827]">
                        {ch.name}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Two Column Summary */}
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-[18px] border border-[#E8ECF3] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
                <div className="flex items-center justify-between">
                  <p className="font-heading text-xs font-bold text-[#111827] sm:text-sm">
                    Scheduled Posts
                  </p>
                  <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#EEF2FA] text-[#0A1F4D]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {[
                    {
                      channel: "Instagram & Facebook",
                      title: "Weekly service spotlight post",
                      time: "Scheduled • Tue 10:00 AM",
                    },
                    {
                      channel: "Google Business Profile",
                      title: "Seasonal hours & offer update",
                      time: "Scheduled • Thu 11:30 AM",
                    },
                  ].map((post) => (
                    <li
                      key={post.title}
                      className="rounded-[12px] border border-[#E8ECF3] bg-[#F7F9FC] p-3 transition-colors hover:border-[#0A1F4D]/20"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#0A1F4D]">
                        {post.channel}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#111827]">
                        {post.title}
                      </p>
                      <p className="mt-1 text-[11px] text-[#7D8796]">
                        {post.time}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[18px] border border-[#E8ECF3] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
                <div className="flex items-center justify-between">
                  <p className="font-heading text-xs font-bold text-[#111827] sm:text-sm">
                    Recent Activity &amp; Inbox
                  </p>
                  <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#EEF2FA] text-[#0A1F4D]">
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
                <ul className="mt-3 space-y-2">
                  {[
                    {
                      tag: "Review Monitoring",
                      detail: "New Google review ready for reply",
                    },
                    {
                      tag: "Social Inbox",
                      detail: "Instagram comment & DM thread",
                    },
                    {
                      tag: "Website Lead Form",
                      detail: "Enquiry captured via business site",
                    },
                  ].map((item) => (
                    <li
                      key={item.tag}
                      className="flex items-center justify-between gap-2 rounded-[12px] border border-[#E8ECF3] bg-[#F7F9FC] p-2.5 transition-colors hover:border-[#0A1F4D]/20"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#111827]">
                          {item.tag}
                        </p>
                        <p className="truncate text-[11px] text-[#4B5563]">
                          {item.detail}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-[8px] border border-[#E8ECF3] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#0A1F4D]">
                        Open
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "calendar" && (
          <motion.div
            key="calendar"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease }}
            className="space-y-3 rounded-[18px] border border-[#E8ECF3] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-heading text-xs font-bold text-[#111827] sm:text-sm">
                  AI Content Planner &amp; Schedule
                </p>
                <p className="text-[11px] text-[#4B5563]">
                  Draft with AI assistance and schedule across supported channels
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-[8px] bg-[#EEF2FA] px-2.5 py-1 text-[11px] font-semibold text-[#0A1F4D]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                AI Post Assistant
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {[
                {
                  day: "Mon",
                  channel: "Instagram",
                  topic: "Product & service overview",
                  state: "Drafted",
                },
                {
                  day: "Wed",
                  channel: "Facebook",
                  topic: "Customer FAQ highlight",
                  state: "Scheduled",
                },
                {
                  day: "Fri",
                  channel: "Google Profile",
                  topic: "Weekend hours & booking link",
                  state: "Scheduled",
                },
              ].map((slot) => (
                <div
                  key={slot.day}
                  className="rounded-[14px] border border-[#E8ECF3] bg-[#F7F9FC] p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#111827]">
                      {slot.day}
                    </span>
                    <span className="rounded-[6px] border border-[#E8ECF3] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#0A1F4D]">
                      {slot.state}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-[#111827]">
                    {slot.channel}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#4B5563]">
                    {slot.topic}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === "gbp" && (
          <motion.div
            key="gbp"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease }}
            className="space-y-3 rounded-[18px] border border-[#E8ECF3] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]"
          >
            <div className="flex items-center justify-between">
              <p className="font-heading text-xs font-bold text-[#111827] sm:text-sm">
                Google Business Profile &amp; Review Management
              </p>
              <span className="text-[11px] font-medium text-[#7D8796]">
                Multi-location Ready
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-[14px] border border-[#E8ECF3] bg-[#F7F9FC] p-3.5">
                <p className="text-[11px] font-bold text-[#0A1F4D]">
                  Profile Completeness &amp; Posts
                </p>
                <p className="mt-1 text-xs text-[#4B5563]">
                  Business hours, service categories, photos, and Google profile
                  posts managed in one place.
                </p>
              </div>
              <div className="rounded-[14px] border border-[#E8ECF3] bg-[#F7F9FC] p-3.5">
                <div className="flex items-center gap-1.5 text-[#0A1F4D]">
                  <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span className="text-[11px] font-bold">
                    Review Monitoring
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#4B5563]">
                  Track incoming customer reviews across locations and draft
                  timely responses.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "seo" && (
          <motion.div
            key="seo"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease }}
            className="space-y-3 rounded-[18px] border border-[#E8ECF3] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]"
          >
            <div className="flex items-center justify-between">
              <p className="font-heading text-xs font-bold text-[#111827] sm:text-sm">
                Local SEO &amp; Website Overview
              </p>
              <Globe className="h-4 w-4 text-[#0A1F4D]" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              {[
                {
                  label: "Local Keyword Tracking",
                  detail: "Monitor visibility for priority local search terms",
                },
                {
                  label: "Competitor Analysis",
                  detail: "Compare profile activity with nearby local listings",
                },
                {
                  label: "Website & Profile Sync",
                  detail: "Keep website business details aligned where supported",
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-[12px] border border-[#E8ECF3] bg-[#F7F9FC] px-3.5 py-2.5"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#111827]">
                      {row.label}
                    </p>
                    <p className="text-[11px] text-[#4B5563]">{row.detail}</p>
                  </div>
                  <span className="rounded-[8px] bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                    Active
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
