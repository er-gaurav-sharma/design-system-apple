import * as React from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  Label,
  Field,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Button,
} from "@claude-design/dashboard-ui";

/**
 * The open menu — grouped items, a separator, and the check indicator on the
 * selected row. `defaultOpen` is what makes the portal content render statically;
 * in real usage you omit it and the trigger opens the menu.
 */
export const Open = () => (
  <div className="w-[280px] pb-[260px]">
    <Field>
      <Label htmlFor="sel-region">Region</Label>
      <Select defaultValue="us-east-1" defaultOpen>
        <SelectTrigger id="sel-region">
          <SelectValue placeholder="Choose a region" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Americas</SelectLabel>
            <SelectItem value="us-east-1">US East (N. Virginia)</SelectItem>
            <SelectItem value="us-west-2">US West (Oregon)</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Europe</SelectLabel>
            <SelectItem value="eu-west-1">EU West (Ireland)</SelectItem>
            <SelectItem value="eu-central-1">EU Central (Frankfurt)</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  </div>
);

/**
 * An open Select inside an open Dialog — the regression guard for the z-index
 * ladder. The list must render over the dialog panel. If it is cut off by the
 * panel or missing, select content has dropped below dialog content again (see
 * docs/project-memory/decisions.md, "Floating content outranks dialog").
 */
export const InsideDialog = () => (
  <Dialog defaultOpen>
    {/* onOpenAutoFocus is prevented only so this static card doesn't render with
        the trigger focused. Real usage keeps the dialog's autofocus. */}
    <DialogContent onOpenAutoFocus={(e) => e.preventDefault()}>
      <DialogHeader>
        <DialogTitle>Schedule report</DialogTitle>
        <DialogDescription>Choose how often the report is sent.</DialogDescription>
      </DialogHeader>
      <Field>
        <Label htmlFor="sel-dlg-frequency">Frequency</Label>
        <Select defaultValue="weekly" defaultOpen>
          <SelectTrigger id="sel-dlg-frequency">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="daily">Daily</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <DialogFooter>
        <Button variant="secondary">Cancel</Button>
        <Button>Save</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);
