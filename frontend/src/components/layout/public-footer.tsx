import React from "react";
import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto w-full max-w-[1680px] px-5 py-12 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2.5">
              <img src="/growthweave-logo.svg" alt="GrowthWeave" className="h-8 w-8 rounded-lg" />
              <span className="text-base font-bold text-slate-900">GrowthWeave</span>
            </Link>
            <p className="text-sm text-slate-600">
              Education, college discovery, assessments, and career management ecosystem built for
              Assam, Northeast India, and national institutions.
            </p>
            <p className="text-xs font-medium text-slate-500">Aajori Private Limited</p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-slate-900">Discovery</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link href="/colleges" className="hover:text-blue-700">Browse Colleges</Link></li>
              <li><Link href="/jobs" className="hover:text-blue-700">Career Opportunities</Link></li>
              <li><Link href="/auth/register?role=student" className="hover:text-blue-700">Student Registration</Link></li>
              <li><Link href="/auth/register?role=college" className="hover:text-blue-700">Partner as College</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-slate-900">Portal Demos</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link href="/student" className="hover:text-blue-700">Student Dashboard</Link></li>
              <li><Link href="/college" className="hover:text-blue-700">College Management</Link></li>
              <li><Link href="/recruiter" className="hover:text-blue-700">Recruiter Workspace</Link></li>
              <li><Link href="/admin" className="hover:text-blue-700">Super Administrator</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-slate-900">Architecture & Status</h4>
            <p className="text-sm text-slate-600">
              Interactive client-facing prototype using structured mock datasets. Prepared for
              future Django REST Framework, PostgreSQL, Redis, and Celery services.
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              Guwahati, Assam · India
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Aajori Private Limited. All rights reserved.</p>
          <p>Prototype demonstration — all records shown are illustrative mock data.</p>
        </div>
      </div>
    </footer>
  );
}
