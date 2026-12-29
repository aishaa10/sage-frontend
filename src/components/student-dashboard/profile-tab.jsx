import { useState } from "react";
import {
  Award,
  BookOpen,
  Camera,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Mail,
  MapPin,
  Pencil,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import { useAuth } from "../../context/use-auth";

export function ProfileTab({ student, summary }) {
  const { updateProfile, changePassword } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState(student?.fullName || "jane doe");
  const [phoneNumber, setPhoneNumber] = useState(student?.phoneNumber || "");
  const [location, setLocation] = useState(student?.location || "");
  const [profileSaved, setProfileSaved] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const handleSaveProfile = async (e) => {
    e.preventDefault();

    if (isSaving) return;

    setIsSaving(true);
    setProfileError("");

    try {
      const updatedProfile = await updateProfile({
        displayName: fullName.trim(),
        phoneNumber: phoneNumber.trim(),
        location: location.trim(),
      });

      const savedName =
        updatedProfile.learnerProfile?.displayName || fullName.trim();

      setFullName(savedName);
      setPhoneNumber(updatedProfile.phoneNumber || "");
      setLocation(updatedProfile.learnerProfile?.location || "");

      setEditing(false);
      setProfileSaved(true);

      setTimeout(() => setProfileSaved(false), 2500);
    } catch (err) {
      setProfileError(
        err.message || "Could not update your profile. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (isChangingPassword) return;
    setPasswordMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordMessage("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 12) {
      setPasswordMessage("Your new password must be at least 12 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage("New password and confirmation do not match.");
      return;
    }

    setIsChangingPassword(true);

    try {
      const response = await changePassword(currentPassword, newPassword);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordMessage(response.message || "Password changed successfully.");
    } catch (err) {
      setPasswordMessage(
        err.message || "Could not change your password. Please try again."
      );
    } finally {
      setIsChangingPassword(false);
    }
  };

  const learningMinutes = summary?.totalLearningMinutes ?? 0;

  return (
    <div className="space-y-6">
      {/* Crimson Header Banner */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="h-28 bg-[#c8232c]" />
        <div className="flex flex-wrap items-end justify-between gap-4 px-6 pb-6">
          <div className="-mt-10 flex items-end gap-4">
            <div className="relative">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-[#c8232c] text-2xl font-extrabold text-white shadow-md">
                {student?.initials || "JD"}
              </div>
              <button
                type="button"
                aria-label="Change profile photo"
                className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-[#c8232c] shadow-sm hover:bg-slate-50"
              >
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="pb-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900">{fullName}</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" />
                  Active
                </span>
              </div>
              <p className="text-xs text-slate-500">Student</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setEditing((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#c8232c] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#b01d25]"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>{editing ? "Cancel Edit" : "Edit Profile"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column: Personal Info + Change Password */}
        <div className="space-y-6 lg:col-span-2">
          <form
            onSubmit={handleSaveProfile}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-base font-bold text-slate-900">Personal Information</h3>
            <p className="text-xs text-slate-500">
              Manage your personal account information.
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Tip: use the camera button on your photo to change it (JPG, PNG or WebP, maximum 5MB).
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-slate-700">Full Name</label>
                <div className="relative mt-1.5">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    disabled={!editing}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-800 disabled:text-slate-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Email Address</label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    disabled
                    value={student?.email || ""}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Phone Number</label>
                <div className="relative mt-1.5">
                  <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    disabled={!editing}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Enter phone number"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-800 disabled:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">Location</label>
                <div className="relative mt-1.5">
                  <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    disabled={!editing}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Enter your location"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-800 disabled:text-slate-500"
                  />
                </div>
              </div>
            </div>

            {profileError && (
              <p role="alert" className="mt-3 text-xs font-semibold text-red-600">
                {profileError}
              </p>
            )}

            {editing && (
              <div className="mt-5 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="rounded-xl bg-[#15398d] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#102c6e] disabled:opacity-60"
                >
                  {isSaving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            )}
            {profileSaved && (
              <p className="mt-3 text-xs font-semibold text-emerald-600">
                Profile details updated.
              </p>
            )}
          </form>

          <form
            onSubmit={handlePasswordSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-[#c8232c]">
                <KeyRound className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900">Change Password</h3>
                <p className="text-xs text-slate-500">
                  Keep your account secure by using a strong password.
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Current Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    type={showCurrent ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-10 text-sm text-slate-800 outline-none focus:border-[#15398d]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrent((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    New Password
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      type={showNew ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-10 text-sm text-slate-800 outline-none focus:border-[#15398d]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Confirm New Password
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      type={showConfirm ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-10 text-sm text-slate-800 outline-none focus:border-[#15398d]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={isChangingPassword}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#c8232c] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#b01d25] disabled:opacity-60"
                >
                  <KeyRound className="h-3.5 w-3.5" />
                  <span>{isChangingPassword ? 'Updating...' : 'Change Password'}</span>
                </button>
              </div>
              {passwordMessage && (
                <p className="text-xs font-semibold text-slate-700">{passwordMessage}</p>
              )}
            </div>
          </form>
        </div>

        {/* Right Column: Account Status, Learning Statistics, Account Security */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">Account Status</h3>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-2 text-slate-600">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Account
                </span>
                <span className="font-semibold text-emerald-600">Active</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-2 text-slate-600">
                  <GraduationCap className="h-4 w-4 text-[#15398d]" />
                  Role
                </span>
                <span className="font-semibold text-slate-900">Student</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900">Learning Statistics</h3>
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3.5">
                <BookOpen className="h-4 w-4 text-[#15398d]" />
                <div>
                  <p className="text-base font-bold text-slate-900">
                    {summary?.totalEnrolled ?? 0}
                  </p>
                  <p className="text-[11px] text-slate-500">Courses Enrolled</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3.5">
                <GraduationCap className="h-4 w-4 text-emerald-600" />
                <div>
                  <p className="text-base font-bold text-slate-900">
                    {summary?.completedCourses?.length ?? 0}
                  </p>
                  <p className="text-[11px] text-slate-500">Courses Completed</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3.5">
                <Award className="h-4 w-4 text-amber-500" />
                <div>
                  <p className="text-base font-bold text-slate-900">
                    {summary?.earnedCertificates?.length ?? 0}
                  </p>
                  <p className="text-[11px] text-slate-500">Certificates Earned</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3.5">
                <Clock className="h-4 w-4 text-[#c8232c]" />
                <div>
                  <p className="text-base font-bold text-slate-900">{learningMinutes}m</p>
                  <p className="text-[11px] text-slate-500">Learning Time</p>
                </div>
              </div>
            </div>
            <p className="mt-3 text-[11px] text-slate-400">
              Learning time is estimated from the lessons you have completed.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>Account Security</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              Never share your password with anyone. Use a unique password that you do not use on other websites.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}