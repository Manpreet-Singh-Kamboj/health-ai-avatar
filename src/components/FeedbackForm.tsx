"use client";
import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface FeedbackFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FeedbackForm({ isOpen, onClose }: FeedbackFormProps) {
  const [formData, setFormData] = useState({
    easyToUse: "",
    avatarHelpful: "",
    easyToUnderstand: "",
    trustResponse: "",
    comments: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Feedback Submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px] md:max-w-md rounded-xl p-6">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-xl font-bold tracking-tight">
            Research Feedback
          </DialogTitle>
          <DialogDescription>
            Help us improve the AI Health Coach experience by sharing your
            thoughts.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="flex flex-col items-center justify-center py-12 space-y-4 animate-in fade-in zoom-in duration-500">
            <CheckCircle2 className="w-20 h-20 text-green-500 drop-shadow-md" />
            <h3 className="text-2xl font-semibold tracking-tight">
              Thank You!
            </h3>
            <p className="text-muted-foreground text-center">
              Your feedback has been saved successfully.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="space-y-5 animate-in fade-in duration-300"
          >
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground/90">
                Was the interface easy to use?
              </label>
              <Select
                required
                onValueChange={(val: string | null) =>
                  handleSelectChange("easyToUse", val ?? "")
                }
              >
                <SelectTrigger className="w-full h-11">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Yes">Yes</SelectItem>
                  <SelectItem value="No">No</SelectItem>
                  <SelectItem value="Somewhat">Somewhat</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground/90">
                Did the avatar feel clear and helpful?
              </label>
              <Select
                required
                onValueChange={(val: string | null) =>
                  handleSelectChange("avatarHelpful", val ?? "")
                }
              >
                <SelectTrigger className="w-full h-11">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Yes">Yes</SelectItem>
                  <SelectItem value="No">No</SelectItem>
                  <SelectItem value="Somewhat">Somewhat</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground/90">
                Was the response easy to understand?
              </label>
              <Select
                required
                onValueChange={(val: string | null) =>
                  handleSelectChange("easyToUnderstand", val ?? "")
                }
              >
                <SelectTrigger className="w-full h-11">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Yes">Yes</SelectItem>
                  <SelectItem value="No">No</SelectItem>
                  <SelectItem value="Somewhat">Somewhat</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground/90">
                Did you trust the response?
              </label>
              <Select
                required
                onValueChange={(val: string | null) =>
                  handleSelectChange("trustResponse", val ?? "")
                }
              >
                <SelectTrigger className="w-full h-11">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Yes">Yes</SelectItem>
                  <SelectItem value="No">No</SelectItem>
                  <SelectItem value="Somewhat">Somewhat</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 pt-2">
              <label className="text-sm font-semibold text-foreground/90">
                Any comments or suggestions?
              </label>
              <Textarea
                placeholder="Your thoughts..."
                className="resize-none h-24 shadow-sm"
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, comments: e.target.value }))
                }
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full font-bold text-md mt-6 shadow-md hover:shadow-lg transition-all duration-300"
            >
              Submit Feedback
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
