import { useState } from "react";

export function ProfileTab({ student, summary }) {
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(student.fullName || "");
  const [phoneNumber, setPhoneNumber] = useState(student.phoneNumber || "");
  const [location, setLocation] = useState(student.location || "");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <div className="space-y-6">
      {/* Banner & Profile Header */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="h-28 w-full bg-[#b91c1c]" />
        <div className="flex flex-wrap items-end justify-between gap-4 px-6 pb-6">
          <div className="-mt-10 flex items-end gap-4">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-[#b91c1c] text-2xl font-bold text-white shadow">
              {student.initials}
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-xs text-slate-700 shadow-sm"
              >
                📷
              </span>
            </div>
            <div className="pb-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900">{fullName}</h2>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                  Active
                </span>
              </div>
              <p className="text-xs text-slate-500">Student</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className="rounded-lg bg-[#c8232c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#b01d25]"
          >
            {isEditing ? "Done" : "✎ Edit Profile"}
          </button>
        </div>
      </div>

      {/* Main Two-Column Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Personal Information */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-900">Personal Information</h3>
            <p className="text-xs text-slate-500">
              Manage your personal account information.
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Tip: use the camera button on your photo to change it (JPG, PNG or WebP, maximum 5MB).
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700">Full Name</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  disabled
                  value={student.email}
                  className="mt-1.5 w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  disabled={!isEditing}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Enter phone number"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">Location</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter your location"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400"
                />
              </div>
            </div>
          </div>

          {/* Change Password */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-900">Change Password</h3>
            <p className="text-xs text-slate-500">
              Keep your account secure by using a strong password.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Current Password
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#c8232c] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#b01d25]"
                >
                  🔒 Change Password
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column Cards */}
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">Account Status</h3>
            <div className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <span className="text-slate-500">Account</span>
                <span className="font-semibold text-emerald-600">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Role</span>
                <span className="font-semibold text-slate-800">Student</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">Learning Statistics</h3>
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
                <span className="text-base text-[#15398d]">📖</span>
                <div>
                  <p className="text-sm font-bold text-slate-900">{summary.totalEnrolled}</p>
                  <p className="text-[11px] text-slate-500">Courses Enrolled</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
                <span className="text-base text-emerald-600">🎓</span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {summary.completedCourses.length}
                  </p>
                  <p className="text-[11px] text-slate-500">Courses Completed</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
                <span className="text-base text-amber-500">🏅</span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {summary.earnedCertificates.length}
                  </p>
                  <p className="text-[11px] text-slate-500">Certificates Earned</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
                <span className="text-base text-rose-500">🕒</span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {summary.totalLearningMinutes}m
                  </p>
                  <p className="text-[11px] text-slate-500">Learning Time</p>
                </div>
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              Learning time is estimated from the lessons you have completed.
            </p>
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-5 shadow-sm">
            <h3 className="text-xs font-bold text-[#15398d]">🛡️ Account Security</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Never share your password with anyone. Use a unique password that you do not
              use on other websites.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
