import { useState } from "react";
import { useProfile, useUpdateProfile } from "@/hooks/use-profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, Trash2 } from "lucide-react";

export default function CMSPage() {
  const { data: profile, isLoading } = useProfile("Navdeep");
  const updateProfile = useUpdateProfile();
  const { toast } = useToast();

  const [formData, setFormData] = useState<any>(null);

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

  const handleSave = async () => {
    try {
      await updateProfile.mutateAsync({ 
        username: profile.username, 
        updates: formData 
      });
      toast({ title: "Profile updated successfully" });
      setFormData(null);
    } catch (err) {
      toast({ title: "Failed to update profile", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Profile CMS</h1>
          <Button onClick={handleSave} disabled={!formData || updateProfile.isPending}>
            {updateProfile.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Save Changes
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
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Username Color</Label>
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
                <div className="space-y-2">
                  <Label>Avatar URL (supports GIFs)</Label>
                  <Input value={currentData.avatarUrl} onChange={(e) => handleChange("avatarUrl", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Background URL</Label>
                  <Input value={currentData.backgroundUrl} onChange={(e) => handleChange("backgroundUrl", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Music URL (Audio)</Label>
                  <Input value={currentData.musicUrl || ""} onChange={(e) => handleChange("musicUrl", e.target.value)} />
                </div>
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
