"use client"

import { useRef, useState } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { mockUser } from "@/lib/placeholder-data"
import { Camera, Eye, EyeOff, CreditCard, Download, Loader2 } from 'lucide-react'
import { useSettings } from "@/hooks/useSetting"

export default function SettingsPage() {

    const {
    user,
    isLoading,
    error,
    profileData,
    setProfileData,
    setProfilePictureFile,
    handleProfileUpdate,
    isUpdatingProfile,
    // ... (state password akan digunakan di tab Security)
  } = useSettings();

  const fileInputRef = useRef<HTMLInputElement>(null);

   if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Loader2 className="h-12 w-12 text-white animate-spin" />
      </div>
    );
  }

    if (error || !user) {
    return (
      <div className="min-h-screen bg-zinc-950 text-center py-20">
        <h1 className="text-2xl font-bold text-red-500">Error</h1>
        <p className="text-zinc-400 mt-2">{error || 'Gagal memuat data pengguna.'}</p>
      </div>
    );
  }

  const getInitials = (name: string = "") => name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <div className="min-h-screen bg-zinc-950">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-white">Settings</h1>
          <p className="text-zinc-400">Manage your account settings and preferences</p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-zinc-900">
            <TabsTrigger value="profile" className="data-[state=active]:bg-zinc-800">
              Profile
            </TabsTrigger>
            <TabsTrigger value="security" className="data-[state=active]:bg-zinc-800">
              Security
            </TabsTrigger>
            <TabsTrigger value="transactions" className="data-[state=active]:bg-zinc-800">
              Transactions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card className="border-zinc-800 bg-zinc-900">
              <CardHeader>
                <CardTitle className="text-white">Informasi Profil</CardTitle>
                <CardDescription className="text-zinc-400">
                  Perbarui informasi profil akun Anda.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleProfileUpdate} className="space-y-6">
                  {error && <p className="text-sm text-red-400">{error}</p>}
                  
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={user.profilePictureUrl || undefined} alt={user.name} />
                      <AvatarFallback className="text-lg">{getInitials(user.name)}</AvatarFallback>
                    </Avatar>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/png, image/jpeg, image/gif"
                      onChange={(e) => setProfilePictureFile(e.target.files ? e.target.files[0] : null)}
                    />
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Camera className="mr-2 h-4 w-4" />
                      Ganti Foto
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white">Nama Lengkap</Label>
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      className="bg-zinc-800 border-zinc-700"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">Email</Label>
                    <Input id="email" type="email" value={user.email} disabled className="bg-zinc-800/50 border-zinc-700 disabled:opacity-70" />
                  </div>

                  <Button type="submit" disabled={isUpdatingProfile}>
                    {isUpdatingProfile ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Simpan Perubahan'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* <TabsContent value="security" className="space-y-6">
            <Card className="border-zinc-800 bg-zinc-900">
              <CardHeader>
                <CardTitle className="text-white">Change Password</CardTitle>
                <CardDescription className="text-zinc-400">
                  Update your password to keep your account secure
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword" className="text-white">Current Password</Label>
                  <div className="relative">
                    <Input
                      id="currentPassword"
                      type={showCurrentPassword ? "text" : "password"}
                      className="bg-zinc-800 border-zinc-700 text-white pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    >
                      {showCurrentPassword ? (
                        <EyeOff className="h-4 w-4 text-zinc-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-zinc-400" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword" className="text-white">New Password</Label>
                  <div className="relative">
                    <Input
                      id="newPassword"
                      type={showNewPassword ? "text" : "password"}
                      className="bg-zinc-800 border-zinc-700 text-white pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      {showNewPassword ? (
                        <EyeOff className="h-4 w-4 text-zinc-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-zinc-400" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-white">Confirm New Password</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      className="bg-zinc-800 border-zinc-700 text-white pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4 text-zinc-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-zinc-400" />
                      )}
                    </Button>
                  </div>
                </div>

                <Button>Update Password</Button>
              </CardContent>
            </Card>

            <Card className="border-zinc-800 bg-zinc-900">
              <CardHeader>
                <CardTitle className="text-white">Two-Factor Authentication</CardTitle>
                <CardDescription className="text-zinc-400">
                  Add an extra layer of security to your account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white">SMS Authentication</p>
                    <p className="text-sm text-zinc-400">
                      Receive verification codes via SMS
                    </p>
                  </div>
                  <Button variant="outline" className="border-zinc-700 bg-transparent hover:bg-zinc-800">
                    Enable
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            <Card className="border-zinc-800 bg-zinc-900">
              <CardHeader>
                <CardTitle className="text-white">Transaction History</CardTitle>
                <CardDescription className="text-zinc-400">
                  View your purchase history and download receipts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800 p-4"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-white">{transaction.course}</h4>
                        <p className="text-sm text-zinc-400">
                          {new Date(transaction.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Badge
                          variant={transaction.status === 'Completed' ? 'default' : 'secondary'}
                          className={transaction.status === 'Completed' ? 'bg-primary' : 'bg-zinc-700'}
                        >
                          {transaction.status}
                        </Badge>
                        <span className="font-medium text-white">
                          ${transaction.amount}
                        </span>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-zinc-700 bg-transparent hover:bg-zinc-700"
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Receipt
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {transactions.length === 0 && (
                  <div className="py-8 text-center">
                    <CreditCard className="mx-auto mb-4 h-12 w-12 text-zinc-400" />
                    <p className="text-lg font-medium text-white">No transactions yet</p>
                    <p className="text-zinc-400">Your purchase history will appear here</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent> */}
        </Tabs>
      </div>
    </div>
  )
}
