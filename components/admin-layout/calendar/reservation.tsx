"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ReservationDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95%] sm:max-w-[500px] text-[#252B37]">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl">
            Create Manual Reservation
          </DialogTitle>
        </DialogHeader>

        <form className="space-y-4">
          {/* Guest Name */}
          <div className="space-y-1">
            <Label>Guest Name</Label>
            <Input placeholder="Enter your name" />
          </div>

          {/* Email */}
          <div className="space-y-1">
            <Label>Email</Label>
            <Input type="email" placeholder="Enter Email Here" />
          </div>

          {/* Phone + Amount side by side on md+ */}
         
            <div className="space-y-1">
              <Label>Phone Number</Label>
              <Input type="tel" placeholder="Enter Phone Number" />
            </div>
            <div className="space-y-1">
              <Label>Amount</Label>
              <Input type="number" placeholder="$ 00.00" />
            </div>
        

          {/* Check-in & Check-out side by side on md+ */}
         
            <div className="space-y-1">
              <Label>Check-in Date</Label>
              <Input type="date" />
            </div>
            <div className="space-y-1">
              <Label>Check-out Date</Label>
              <Input type="date" />
            </div>
          

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-[#53CFF0] text-black hover:bg-[#3ab8db]"
          >
            Create Reservation
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
