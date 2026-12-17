"use client";

import type { ComponentType } from "react";

import { CommandCard } from "./command-card";
import { ContrastCard } from "./contrast-card";
import { DeployCard } from "./deploy-card";
import { DoseCard } from "./dose-card";
import { FeedbackCard } from "./feedback-card";
import { OtpCard } from "./otp-card";
import { PasswordCard } from "./password-card";
import { SeatCard } from "./seat-card";
import { ShipmentCard } from "./shipment-card";
import { SplitCard } from "./split-card";
import { UploadCard } from "./upload-card";
import { VoiceNoteCard } from "./voice-note-card";

/** Live experiment components, keyed by the slugs in src/lib/experiments.ts. */
export const LIVE: Record<string, ComponentType> = {
  deploy: DeployCard,
  shipment: ShipmentCard,
  dose: DoseCard,
  contrast: ContrastCard,
  otp: OtpCard,
  "voice-note": VoiceNoteCard,
  split: SplitCard,
  feedback: FeedbackCard,
  command: CommandCard,
  upload: UploadCard,
  seats: SeatCard,
  password: PasswordCard,
};
