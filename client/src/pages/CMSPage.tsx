import { useState } from "react";
import { useProfile, useUpdateProfile } from "@/hooks/use-profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, Trash2, Upload } from "lucide-react";
import { uploadFile } from "@/lib/storage";

export default function CMSPage() {
  const { data: profile, isLoading } = useProfile("Navdeep");
  const updateProfile = useUpdateProfile();
  const { toast } = useToast();

  const [formData, setFormData] = useState<any>(null);
  const [uploading, setUploading] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!profile) return <div>Profile not found</div>;

  const currentData = formData || profile;

  const handleChange = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...(prev || profile), [field]: value }));
  };

  const handleFileUpload = async (field: string, file: File) => {
    setUploading(field);
    try {
      const { url } = await uploadFile(file);
      handleChange(field, url);
      toast({ title: "Upload successful" });
    } catch (error) {
      toast({ 
        title: "Upload failed", 
        description: error instanceof Error ? error.message : "Internal error",
        variant: "destructive" 
      });
    } finally {
      setUploading(null);
    }
  };

  const saveChanges = async () => {
    if (!formData) return;
    
    try {
      await updateProfile.mutateAsync({ 
        username: profile.username, 
        updates: formData 
      });
      toast({ title: "Profile updated" });
      setFormData(null);
    } catch (error) {
      toast({ 
        title: "Save failed", 
        description: "Please try again later",
        variant: "destructive" 
      });
    }
  };

  const FileUploadField = ({ label, field, accept }: { label: string, field: string, accept?: string }) => (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex gap-2">
        <Input 
          value={currentData[field] || ""} 
          onChange={(e) => handleChange(field, e.target.value)} 
          className="flex-1"
        />
        <div className="relative">
          <Input 
            type="file" 
            className="absolute inset-0 opacity-0 cursor-pointer w-10" 
            accept={accept}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileUpload(field, file);
            }}
          />
          <Button variant="outline" size="icon" disabled={uploading === field}>
            {uploading === field ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Manage Profile</h1>
          <Button onClick={saveChanges} disabled={!formData || updateProfile.isPending}>
            {updateProfile.isPending ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              "Save Changes"
            )}
          </Button>
        </div>

        <Tabs defaultValue="appearance">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="social">Social Links</TabsTrigger>
          </TabsList>

          <TabsContent value="appearance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Visual Customization</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Username Font</Label>
                    <Select value={currentData.usernameFont} onValueChange={(v) => handleChange("usernameFont", v)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sans-serif">Sans Serif</SelectItem>
                        <SelectItem value="serif">Serif</SelectItem>
                        <SelectItem value="mono">Monospace</SelectItem>
                        <SelectItem value="'Bangers', cursive">Bangers</SelectItem>
                        <SelectItem value="'Press Start 2P', cursive">Pixel</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Theme Color (Text & Icons)</Label>
                    <div className="flex gap-2">
                      <Input 
                        type="color" 
                        className="w-12 p-1 h-10 bg-transparent border-none" 
                        value={currentData.usernameColor} 
                        onChange={(e) => handleChange("usernameColor", e.target.value)} 
                      />
                      <Input 
                        value={currentData.usernameColor} 
                        onChange={(e) => handleChange("usernameColor", e.target.value)} 
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Username Effect</Label>
                    <Select value={currentData.usernameEffect} onValueChange={(v) => handleChange("usernameEffect", v)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="glow">Glow</SelectItem>
                        <SelectItem value="shadow">Shadow</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Social Icon Design</Label>
                    <Select value={currentData.socialIconDesign} onValueChange={(v) => handleChange("socialIconDesign", v)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pixel">Pixel</SelectItem>
                        <SelectItem value="standard">Standard</SelectItem>
                        <SelectItem value="minimal">Minimal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Background Type</Label>
                  <Select value={currentData.backgroundType} onValueChange={(v) => handleChange("backgroundType", v)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="image">Image</SelectItem>
                      <SelectItem value="video">Video</SelectItem>
                      <SelectItem value="gif">GIF</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Media & Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Display Name</Label>
                  <Input value={currentData.displayName} onChange={(e) => handleChange("displayName", e.target.value)} />
                </div>
                
                <FileUploadField label="Avatar (supports GIFs)" field="avatarUrl" accept="image/*" />
                <FileUploadField label="Background" field="backgroundUrl" accept="image/*,video/*" />
                <FileUploadField label="Music (Audio)" field="musicUrl" accept="audio/*" />

                <div className="space-y-2">
                  <Label>Custom Status</Label>
                  <Input value={currentData.customStatus || ""} onChange={(e) => handleChange("customStatus", e.target.value)} />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="social" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Social Links</CardTitle>
                  <Button size="sm" onClick={() => {
                    const links = [...(currentData.socialLinks || [])];
                    links.push({ platform: "instagram", url: "" });
                    handleChange("socialLinks", links);
                  }}>
                    <Plus className="w-4 h-4 mr-1" /> Add Link
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {currentData.socialLinks.map((link: any, idx: number) => (
                  <div key={idx} className="flex gap-4 items-end border-b pb-4 last:border-0">
                    <div className="flex-1 space-y-2">
                      <Label>Platform</Label>
                      <Select 
                        value={link.platform} 
                        onValueChange={(v) => {
                          const links = [...currentData.socialLinks];
                          links[idx] = { ...links[idx], platform: v };
                          handleChange("socialLinks", links);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="instagram">Instagram</SelectItem>
                        <SelectItem value="snapchat">Snapchat</SelectItem>
                        <SelectItem value="pinterest">Pinterest</SelectItem>
                        <SelectItem value="facebook">Facebook</SelectItem>
                        <SelectItem value="reddit">Reddit</SelectItem>
                        <SelectItem value="spotify">Spotify</SelectItem>
                        <SelectItem value="github">GitHub</SelectItem>
                        <SelectItem value="telegram">Telegram</SelectItem>
                        <SelectItem value="youtube">YouTube</SelectItem>
                        <SelectItem value="twitter">Twitter</SelectItem>
                        <SelectItem value="tiktok">TikTok</SelectItem>
                        <SelectItem value="twitch">Twitch</SelectItem>
                        <SelectItem value="linkedin">LinkedIn</SelectItem>
                        <SelectItem value="discord">Discord</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex-[2] space-y-2">
                      <Label>URL</Label>
                      <Input 
                        value={link.url} 
                        onChange={(e) => {
                          const links = [...currentData.socialLinks];
                          links[idx] = { ...links[idx], url: e.target.value };
                          handleChange("socialLinks", links);
                        }} 
                      />
                    </div>
                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => {
                      const links = currentData.socialLinks.filter((_: any, i: number) => i !== idx);
                      handleChange("socialLinks", links);
                    }}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
