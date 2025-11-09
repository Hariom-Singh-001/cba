import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StoryModal({ isOpen, onClose }: StoryModalProps) {
  const [storyType, setStoryType] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Story submitted');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">Share Your Story</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="story-name">Your Name</Label>
            <Input
              id="story-name"
              type="text"
              placeholder="John Doe"
              data-testid="input-story-name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="story-type">Story Type</Label>
            <Select value={storyType} onValueChange={setStoryType} required>
              <SelectTrigger data-testid="select-story-type">
                <SelectValue placeholder="Select story type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="blood-donation">Blood Donation</SelectItem>
                <SelectItem value="fundraising">Fundraising</SelectItem>
                <SelectItem value="equipment">Medical Equipment</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="story-title">Story Title</Label>
            <Input
              id="story-title"
              type="text"
              placeholder="How I helped save a life..."
              data-testid="input-story-title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="story-content">Your Story</Label>
            <Textarea
              id="story-content"
              placeholder="Share your inspiring story..."
              className="min-h-[150px]"
              data-testid="textarea-story-content"
              required
            />
            <p className="text-xs text-muted-foreground">Minimum 100 characters</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="story-image">Image (Optional)</Label>
            <Input
              id="story-image"
              type="file"
              accept="image/*"
              data-testid="input-story-image"
            />
          </div>

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={onClose} data-testid="button-cancel-story">
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-primary text-primary-foreground"
              data-testid="button-submit-story"
            >
              Submit Story
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
