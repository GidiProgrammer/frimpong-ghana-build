import { useState, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Upload, X, GripVertical, Plus } from "lucide-react";

interface ProjectImage {
  id: string;
  image_url: string;
  caption: string | null;
  display_order: number;
}

interface ProjectImagesManagerProps {
  projectId: string;
  images: ProjectImage[];
  onImagesChange: () => void;
}

const ProjectImagesManager = ({ projectId, images, onImagesChange }: ProjectImagesManagerProps) => {
  const [uploading, setUploading] = useState(false);
  const [editingCaption, setEditingCaption] = useState<string | null>(null);
  const [captionValue, setCaptionValue] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;

    setUploading(true);

    try {
      const maxOrder = images.length > 0 ? Math.max(...images.map((img) => img.display_order)) : -1;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        if (!file.type.startsWith("image/")) {
          toast({ title: "Error", description: `${file.name} is not an image`, variant: "destructive" });
          continue;
        }

        if (file.size > 5 * 1024 * 1024) {
          toast({ title: "Error", description: `${file.name} is larger than 5MB`, variant: "destructive" });
          continue;
        }

        const fileExt = file.name.split(".").pop();
        const fileName = `${crypto.randomUUID()}.${fileExt}`;
        const filePath = `projects/${projectId}/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("project-images")
          .upload(filePath, file);

        if (uploadError) {
          toast({ title: "Error", description: uploadError.message, variant: "destructive" });
          continue;
        }

        const { data: { publicUrl } } = supabase.storage
          .from("project-images")
          .getPublicUrl(filePath);

        const { error: insertError } = await supabase
          .from("project_images")
          .insert({
            project_id: projectId,
            image_url: publicUrl,
            display_order: maxOrder + i + 1,
          });

        if (insertError) {
          toast({ title: "Error", description: insertError.message, variant: "destructive" });
        }
      }

      toast({ title: "Success", description: "Images uploaded successfully" });
      onImagesChange();
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDelete = async (imageId: string) => {
    const { error } = await supabase.from("project_images").delete().eq("id", imageId);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Image deleted" });
      onImagesChange();
    }
  };

  const handleUpdateCaption = async (imageId: string) => {
    const { error } = await supabase
      .from("project_images")
      .update({ caption: captionValue })
      .eq("id", imageId);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      setEditingCaption(null);
      setCaptionValue("");
      onImagesChange();
    }
  };

  const startEditCaption = (image: ProjectImage) => {
    setEditingCaption(image.id);
    setCaptionValue(image.caption || "");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-sm">Gallery Images ({images.length})</h4>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
        >
          <Plus className="h-4 w-4 mr-1" />
          {uploading ? "Uploading..." : "Add Images"}
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleUpload}
          className="hidden"
        />
      </div>

      {images.length > 0 ? (
        <div className="grid grid-cols-3 gap-2">
          {images
            .sort((a, b) => a.display_order - b.display_order)
            .map((image) => (
              <div key={image.id} className="relative group aspect-square rounded-md overflow-hidden border">
                <img
                  src={image.image_url}
                  alt={image.caption || "Gallery image"}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => handleDelete(image.id)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                {editingCaption === image.id ? (
                  <div className="absolute bottom-0 left-0 right-0 p-1 bg-background/90">
                    <div className="flex gap-1">
                      <Input
                        value={captionValue}
                        onChange={(e) => setCaptionValue(e.target.value)}
                        placeholder="Caption"
                        className="h-7 text-xs"
                      />
                      <Button
                        type="button"
                        size="sm"
                        className="h-7 text-xs px-2"
                        onClick={() => handleUpdateCaption(image.id)}
                      >
                        Save
                      </Button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="absolute bottom-0 left-0 right-0 p-1 bg-black/60 text-white text-xs truncate opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => startEditCaption(image)}
                  >
                    {image.caption || "Add caption..."}
                  </button>
                )}
              </div>
            ))}
        </div>
      ) : (
        <div
          className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-primary/50 transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="h-6 w-6 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">Click to upload gallery images</p>
        </div>
      )}
    </div>
  );
};

export default ProjectImagesManager;
