"use client";

import { useState } from "react";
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
} from "lucide-react";

type TabId = "overview" | "calendar" | "gbp" | "seo";

const tabs: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "calendar", label: "Content Calendar", icon: Calendar },
  { id: "gbp", label: "GBP & Reviews", icon: MapPin },
  { id: "seo", label: "Local SEO", icon: Search },
];

export function DashboardMockup() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <div
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_40px_-15px_rgba(15,23,42,0.14)]"
      aria-label="Interactive preview of the Saral Digital workspace"
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="ml-2 rounded-md border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-slate-500">
            digital.saralone.com/workspace
          </span>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-medium text-blue-700 sm:inline-flex">
          <Building2 className="h-3 w-3" aria-hidden="true" />
          Illustrative Product View
        </span>
      </div>

      {/* Workspace Tabs */}
      <div
        role="tablist"
        aria-label="Dashboard preview sections"
        className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-3 pt-2"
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
              className={`inline-flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? "border-blue-700 text-blue-700"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="bg-slate-50/60 p-4 sm:p-5">
        {activeTab === "overview" && (
          <div className="space-y-4">
            {/* Connected Channels Row */}
            <div className="rounded-xl border border-slate-200 bg-white p-3.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-900">
                  Connected Digital Channels
                </p>
                <span className="text-[11px] font-medium text-emerald-700">
                  4 Channels Linked
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  { name: "Google Business", status: "Active" },
                  { name: "Instagram", status: "Active" },
                  { name: "Facebook Page", status: "Active" },
                  { name: "Business Website", status: "Published" },
                ].map((ch) => (
                  <div
                    key={ch.name}
                    className="rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-2"
                  >
                    <p className="truncate text-[11px] font-semibold text-slate-800">
                      {ch.name}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {ch.status}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Two Column Summary */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-900">
                    Scheduled Posts
                  </p>
                  <Clock className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                </div>
                <ul className="mt-3 space-y-2">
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
                      className="rounded-lg border border-slate-100 bg-slate-50 p-2.5"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-700">
                        {post.channel}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-slate-800">
                        {post.title}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-500">
                        {post.time}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-900">
                    Recent Activity & Inbox
                  </p>
                  <MessageSquare
                    className="h-3.5 w-3.5 text-teal-700"
                    aria-hidden="true"
                  />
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
                      className="flex items-start justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 p-2.5"
                    >
                      <div>
                        <p className="text-[11px] font-semibold text-slate-800">
                          {item.tag}
                        </p>
                        <p className="text-[10px] text-slate-500">
                          {item.detail}
                        </p>
                      </div>
                      <span className="shrink-0 rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-600 ring-1 ring-slate-200">
                        Open
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === "calendar" && (
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  AI Content Planner & Schedule
                </p>
                <p className="text-[11px] text-slate-500">
                  Draft with AI assistance and schedule across supported channels
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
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
                  className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-700">
                      {slot.day}
                    </span>
                    <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-blue-700 ring-1 ring-blue-100">
                      {slot.state}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-slate-900">
                    {slot.channel}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    {slot.topic}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "gbp" && (
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-900">
                Google Business Profile & Review Management
              </p>
              <span className="text-[11px] font-medium text-slate-500">
                Multi-location Ready
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                <p className="text-[11px] font-semibold text-slate-700">
                  Profile Completeness & Posts
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Business hours, service categories, photos, and Google profile
                  posts managed in one place.
                </p>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span className="text-[11px] font-semibold text-slate-800">
                    Review Monitoring
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Track incoming customer reviews across locations and draft
                  timely responses.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "seo" && (
          <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-900">
                Local SEO & Website Overview
              </p>
              <Globe className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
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
                  className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-800">
                      {row.label}
                    </p>
                    <p className="text-[11px] text-slate-500">{row.detail}</p>
                  </div>
                  <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-700">
                    Active
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
