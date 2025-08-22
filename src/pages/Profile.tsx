// src/pages/Profile.tsx
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  AtSign,
  BadgeCheck,
  Calendar,
  Edit3,
  Globe,
  LinkIcon,
  Lock,
  MapPin,
  Phone,
  Save,
  Star,
  User,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

type UserType = {
  _id: string;
  name: string;
  username?: string;
  email: string;
  phone?: string;
  location?: string;
  bio?: string;
  skills?: string[];
  languages?: string[];
  website?: string;
  social?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
  avatarUrl?: string;
  createdAt?: string;
  averageRating?: number;
  reviewCount?: number;
  completedOrders?: number;
  verified?: boolean;
};

const API = import.meta.env.VITE_API_URL;

export default function Profile() {
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pwSaving, setPwSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const token = useMemo(() => localStorage.getItem("token") || "", []);
  const avatarInputRef = useRef<HTMLInputElement | null>(null);

  // Editable state
  const [form, setForm] = useState<Partial<UserType>>({});
  const [pwForm, setPwForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });

  useEffect(() => {
    let cancelled = false;

    const fetchMe = async () => {
      setLoading(true);
      try {
        const API = import.meta.env.VITE_API_URL;
        if (!API) {
          console.error("VITE_API_URL is missing");
        }

        const token = localStorage.getItem("token") || "";

        // If you use httpOnly cookies for auth, you must include credentials.
        // If you use Bearer tokens, we’ll send Authorization.
        const headers: Record<string, string> = {};
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch(`${API}/users/me`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`, // if you’re using tokens
            "Content-Type": "application/json",
          },
          credentials: "include", // safe: works for cookie-based auth; harmless if not used
        });

        // Helpful diagnostics
        console.debug(
          "[/users/me] status:",
          res.status,
          "hasToken:",
          Boolean(token),
          "url:",
          `${API}/users/me`
        );

        if (res.status === 401 || res.status === 403) {
          // unauthorized → show message and bail
          if (!cancelled) {
            setUser(null);
            toast({
              title: "You’re not signed in",
              description:
                "Your session may have expired. Please log in again.",
            });
          }
          return;
        }

        if (!res.ok) {
          // e.g., 500 or 404
          const text = await res.text().catch(() => "");
          throw new Error(
            `Failed to fetch profile (${res.status}). ${text || ""}`.trim()
          );
        }

        // Some APIs wrap payloads (e.g., { user: {...} } or { data: {...} })
        let payload: any = null;
        const contentType = res.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
          payload = await res.json();
        } else {
          throw new Error("Unexpected content-type from /users/me");
        }

        const maybeUser = payload?.user ?? payload?.data ?? payload; // accept several common shapes

        if (!maybeUser || !maybeUser._id) {
          throw new Error("Profile payload did not include a user object");
        }

        if (!cancelled) {
          setUser(maybeUser);
          setForm({
            name: maybeUser.name,
            username: maybeUser.username,
            email: maybeUser.email,
            phone: maybeUser.phone || "",
            location: maybeUser.location || "",
            bio: maybeUser.bio || "",
            skills: maybeUser.skills || [],
            languages: maybeUser.languages || [],
            website: maybeUser.website || "",
            social: maybeUser.social || {},
          });
        }
      } catch (e: any) {
        console.error("fetch /users/me error:", e);
        if (!cancelled) {
          setUser(null);
          toast({
            title: "Error loading profile",
            description: e.message || "Please try again.",
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchMe();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleChange = (key: keyof UserType, val: any) => {
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const handleNestedSocial = (
    key: keyof NonNullable<UserType["social"]>,
    val: string
  ) => {
    setForm((prev) => ({
      ...prev,
      social: { ...(prev.social || {}), [key]: val },
    }));
  };

  const toCSV = (arr?: string[]) => (arr && arr.length ? arr.join(", ") : "");
  const fromCSV = (val: string) =>
    val
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

  const saveProfile = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const res = await fetch(`${API}/users/${user._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          skills:
            typeof form.skills === "string"
              ? fromCSV(form.skills as unknown as string)
              : form.skills,
          languages:
            typeof form.languages === "string"
              ? fromCSV(form.languages as unknown as string)
              : form.languages,
        }),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to update profile");
      const updated: UserType = await res.json();
      setUser(updated);
      setForm({
        name: updated.name,
        username: updated.username,
        email: updated.email,
        phone: updated.phone || "",
        location: updated.location || "",
        bio: updated.bio || "",
        skills: updated.skills || [],
        languages: updated.languages || [],
        website: updated.website || "",
        social: updated.social || {},
      });
      setIsEditing(false);
      toast({
        title: "Profile updated",
        description: "Your changes have been saved.",
      });
    } catch (e: any) {
      toast({
        title: "Update failed",
        description: e.message || "Please try again.",
      });
    } finally {
      setSaving(false);
    }
  };

  const uploadAvatar = async (file: File) => {
    if (!user) return;
    const fd = new FormData();
    fd.append("avatar", file);
    try {
      const res = await fetch(`${API}/users/${user._id}/avatar`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Avatar upload failed");
      const updated: UserType = await res.json();
      setUser(updated);
      toast({ title: "Avatar updated" });
    } catch (e: any) {
      toast({
        title: "Upload failed",
        description: e.message || "Try a different image.",
      });
    }
  };

  const changePassword = async () => {
    if (pwForm.newPassword !== pwForm.confirmNewPassword) {
      toast({ title: "Passwords do not match" });
      return;
    }
    if (!user) return;
    setPwSaving(true);
    try {
      const res = await fetch(`${API}/users/${user._id}/password`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(pwForm),
      });
      if (!res.ok) throw new Error("Password update failed");
      setPwForm({
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      });
      toast({ title: "Password updated" });
    } catch (e: any) {
      toast({
        title: "Failed to update password",
        description: e.message || "Please try again.",
      });
    } finally {
      setPwSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="border-b bg-muted/30">
          <div className="container mx-auto px-4 py-4">
            <div className="h-4 w-40 bg-muted rounded" />
          </div>
        </div>
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="h-64 bg-muted rounded-lg" />
              <div className="h-40 bg-muted rounded-lg" />
            </div>
            <div className="space-y-6">
              <div className="h-64 bg-muted rounded-lg" />
              <div className="h-40 bg-muted rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">No Profile Found</h1>
          <p className="text-muted-foreground mb-4">
            Please log in to view your profile.
          </p>
          <Link to="/browse">
            <Button>Browse Services</Button>
          </Link>
        </div>
      </div>
    );
  }

  const joinedYear = user.createdAt
    ? new Date(user.createdAt).getFullYear()
    : undefined;

  return (
    <div className="min-h-screen bg-background">
      {/* Back Navigation */}
      <div className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-4">
          <Link
            to="/browse"
            className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Browse
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header / Cover */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <img
                      src={
                        user.avatarUrl ||
                        "https://api.dicebear.com/7.x/initials/svg?seed=" +
                          encodeURIComponent(user.name)
                      }
                      alt={user.name}
                      className="w-24 h-24 rounded-full object-cover"
                    />
                    <input
                      ref={avatarInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) uploadAvatar(file);
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h1 className="text-3xl font-bold">{user.name}</h1>
                      {user.verified && (
                        <Badge
                          variant="secondary"
                          className="inline-flex items-center gap-1"
                        >
                          <BadgeCheck className="h-4 w-4 text-primary" />{" "}
                          Verified
                        </Badge>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-muted-foreground">
                      {user.username && (
                        <span className="inline-flex items-center gap-1">
                          <AtSign className="h-4 w-4" />
                          {user.username}
                        </span>
                      )}
                      {user.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {user.location}
                        </span>
                      )}
                      {joinedYear && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Member since {joinedYear}
                        </span>
                      )}
                      {typeof user.averageRating === "number" && (
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          {user.averageRating} ({user.reviewCount || 0})
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => avatarInputRef.current?.click()}
                      >
                        <Edit3 className="h-4 w-4 mr-2" />
                        Change Avatar
                      </Button>
                      <Button
                        variant={isEditing ? "secondary" : "default"}
                        size="sm"
                        onClick={() => setIsEditing((s) => !s)}
                      >
                        {isEditing ? (
                          <>
                            <Lock className="h-4 w-4 mr-2" />
                            Stop Editing
                          </>
                        ) : (
                          <>
                            <Edit3 className="h-4 w-4 mr-2" />
                            Edit Profile
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="edit">Edit Profile</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
              </TabsList>

              {/* Overview */}
              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>About</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                      {user.bio || "No bio yet."}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Email:</span>
                        <span className="font-medium">{user.email}</span>
                      </div>
                      {user.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">Phone:</span>
                          <span className="font-medium">{user.phone}</span>
                        </div>
                      )}
                      {user.website && (
                        <div className="flex items-center gap-2">
                          <Globe className="h-4 w-4 text-muted-foreground" />
                          <a
                            href={user.website}
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium underline underline-offset-4"
                          >
                            {user.website}
                          </a>
                        </div>
                      )}
                      {(user.social?.twitter ||
                        user.social?.linkedin ||
                        user.social?.github) && (
                        <div className="flex items-center gap-2">
                          <LinkIcon className="h-4 w-4 text-muted-foreground" />
                          <div className="flex flex-wrap gap-2">
                            {user.social?.twitter && (
                              <a
                                href={`https://twitter.com/${user.social.twitter}`}
                                className="text-primary underline underline-offset-4"
                                target="_blank"
                                rel="noreferrer"
                              >
                                Twitter
                              </a>
                            )}
                            {user.social?.linkedin && (
                              <a
                                href={user.social.linkedin}
                                className="text-primary underline underline-offset-4"
                                target="_blank"
                                rel="noreferrer"
                              >
                                LinkedIn
                              </a>
                            )}
                            {user.social?.github && (
                              <a
                                href={`https://github.com/${user.social.github}`}
                                className="text-primary underline underline-offset-4"
                                target="_blank"
                                rel="noreferrer"
                              >
                                GitHub
                              </a>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Skills & Languages */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                      <div>
                        <h4 className="font-semibold mb-2">Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {(user.skills && user.skills.length
                            ? user.skills
                            : ["Not added"]
                          ).map((skill, i) => (
                            <Badge key={i} variant="outline">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Languages</h4>
                        <div className="flex flex-wrap gap-2">
                          {(user.languages && user.languages.length
                            ? user.languages
                            : ["Not added"]
                          ).map((lang, i) => (
                            <Badge key={i} variant="secondary">
                              {lang}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Stats (mirroring Service sidebar style) */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Activity</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Orders completed
                      </span>
                      <span className="font-medium">
                        {user.completedOrders ?? 0}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Reviews</span>
                      <span className="font-medium">
                        {user.reviewCount ?? 0}
                      </span>
                    </div>
                    {typeof user.averageRating === "number" && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Average rating
                        </span>
                        <span className="font-medium">
                          {user.averageRating}
                        </span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Edit Profile */}
              <TabsContent value="edit" className="space-y-6">
                {!isEditing ? (
                  <Card>
                    <CardContent className="py-8 text-center">
                      <p className="text-muted-foreground mb-4">
                        Click &ldquo;Edit Profile&rdquo; above to make changes.
                      </p>
                      <Button onClick={() => setIsEditing(true)}>
                        <Edit3 className="h-4 w-4 mr-2" />
                        Edit Profile
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardHeader>
                      <CardTitle>Edit Your Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">
                            Full Name
                          </label>
                          <Input
                            value={form.name || ""}
                            onChange={(e) =>
                              handleChange("name", e.target.value)
                            }
                            placeholder="Your name"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">
                            Username
                          </label>
                          <Input
                            value={form.username || ""}
                            onChange={(e) =>
                              handleChange("username", e.target.value)
                            }
                            placeholder="e.g. umanga"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">
                            Email
                          </label>
                          <Input
                            type="email"
                            value={form.email || ""}
                            onChange={(e) =>
                              handleChange("email", e.target.value)
                            }
                            placeholder="you@example.com"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">
                            Phone
                          </label>
                          <Input
                            value={form.phone || ""}
                            onChange={(e) =>
                              handleChange("phone", e.target.value)
                            }
                            placeholder="+977 98XXXXXXXX"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">
                            Location
                          </label>
                          <Input
                            value={form.location || ""}
                            onChange={(e) =>
                              handleChange("location", e.target.value)
                            }
                            placeholder="Kathmandu, Nepal"
                          />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                          <label className="text-sm text-muted-foreground">
                            Bio
                          </label>
                          <Textarea
                            value={form.bio || ""}
                            onChange={(e) =>
                              handleChange("bio", e.target.value)
                            }
                            placeholder="Tell people about you…"
                            rows={4}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">
                            Skills (comma separated)
                          </label>
                          <Input
                            value={
                              typeof form.skills === "string"
                                ? (form.skills as unknown as string)
                                : toCSV(form.skills)
                            }
                            onChange={(e) =>
                              handleChange("skills", e.target.value)
                            }
                            placeholder="React, Node.js, Tailwind"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">
                            Languages (comma separated)
                          </label>
                          <Input
                            value={
                              typeof form.languages === "string"
                                ? (form.languages as unknown as string)
                                : toCSV(form.languages)
                            }
                            onChange={(e) =>
                              handleChange("languages", e.target.value)
                            }
                            placeholder="English, Nepali"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">
                            Website
                          </label>
                          <Input
                            value={form.website || ""}
                            onChange={(e) =>
                              handleChange("website", e.target.value)
                            }
                            placeholder="https://example.com"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">
                            Twitter (handle only)
                          </label>
                          <Input
                            value={form.social?.twitter || ""}
                            onChange={(e) =>
                              handleNestedSocial("twitter", e.target.value)
                            }
                            placeholder="umanga_dev"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">
                            LinkedIn (full URL)
                          </label>
                          <Input
                            value={form.social?.linkedin || ""}
                            onChange={(e) =>
                              handleNestedSocial("linkedin", e.target.value)
                            }
                            placeholder="https://www.linkedin.com/in/…"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-muted-foreground">
                            GitHub (username)
                          </label>
                          <Input
                            value={form.social?.github || ""}
                            onChange={(e) =>
                              handleNestedSocial("github", e.target.value)
                            }
                            placeholder="umanga"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button onClick={saveProfile} disabled={saving}>
                          <Save className="h-4 w-4 mr-2" />
                          {saving ? "Saving…" : "Save Changes"}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setIsEditing(false)}
                          disabled={saving}
                        >
                          Cancel
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Security */}
              <TabsContent value="security" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Change Password</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm text-muted-foreground">
                          Current Password
                        </label>
                        <Input
                          type="password"
                          value={pwForm.currentPassword}
                          onChange={(e) =>
                            setPwForm((p) => ({
                              ...p,
                              currentPassword: e.target.value,
                            }))
                          }
                          placeholder="••••••••"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm text-muted-foreground">
                          New Password
                        </label>
                        <Input
                          type="password"
                          value={pwForm.newPassword}
                          onChange={(e) =>
                            setPwForm((p) => ({
                              ...p,
                              newPassword: e.target.value,
                            }))
                          }
                          placeholder="••••••••"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm text-muted-foreground">
                          Confirm New Password
                        </label>
                        <Input
                          type="password"
                          value={pwForm.confirmNewPassword}
                          onChange={(e) =>
                            setPwForm((p) => ({
                              ...p,
                              confirmNewPassword: e.target.value,
                            }))
                          }
                          placeholder="••••••••"
                        />
                      </div>
                    </div>
                    <Button onClick={changePassword} disabled={pwSaving}>
                      <Lock className="h-4 w-4 mr-2" />
                      {pwSaving ? "Updating…" : "Update Password"}
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar (mirrors ServiceDetail aesthetic) */}
          <div className="space-y-6">
            <Card className="sticky top-4">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Profile completeness
                    </p>
                    <p className="text-3xl font-bold text-primary">
                      {Math.min(
                        100,
                        [
                          user.bio,
                          user.location,
                          user.skills?.length,
                          user.languages?.length,
                          user.avatarUrl,
                        ].filter(Boolean).length * 20
                      )}
                      %
                    </p>
                  </div>
                  <Badge className="bg-primary/10 text-primary">Account</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Email</span>
                  <span className="font-medium">{user.email}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">
                    Orders completed
                  </span>
                  <span className="font-medium">
                    {user.completedOrders ?? 0}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Reviews</span>
                  <span className="font-medium">{user.reviewCount ?? 0}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-2">
                <Button variant="outline" onClick={() => setIsEditing(true)}>
                  <Edit3 className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
                {user.website && (
                  <a href={user.website} target="_blank" rel="noreferrer">
                    <Button variant="outline" className="w-full">
                      <Globe className="h-4 w-4 mr-2" />
                      Visit Website
                    </Button>
                  </a>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
