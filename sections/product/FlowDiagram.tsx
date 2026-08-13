import Image from "next/image";
import {
  CalendarBlankIcon,
  ChatCircleDotsIcon,
  EnvelopeSimpleIcon,
  FileTextIcon,
  LightbulbIcon,
  ListChecksIcon,
  NoteIcon,
  TableIcon,
  TrendUpIcon,
  UsersThreeIcon,
  LightningIcon,
  TargetIcon,
} from "@phosphor-icons/react/ssr";
import { FlowBranches } from "./FlowBranches";
import { Orb } from "./Orb";

const SCATTERED = [
  { label: "Ideas", Icon: LightbulbIcon, at: "top-[12%] left-[7%]" },
  { label: "Tasks", Icon: ListChecksIcon, at: "top-[5%] left-[24%]" },
  { label: "Notes", Icon: NoteIcon, at: "top-[38%] left-[4%]" },
  { label: "Spreadsheets", Icon: TableIcon, at: "top-[45%] left-[16%]" },
  { label: "Chats", Icon: ChatCircleDotsIcon, at: "top-[57%] left-[6%]" },
  { label: "Emails", Icon: EnvelopeSimpleIcon, at: "top-[70%] left-[9%]" },
  { label: "Docs", Icon: FileTextIcon, at: "top-[68%] left-[28%]" },
  { label: "Deadlines", Icon: CalendarBlankIcon, at: "top-[86%] left-[19%]" },
];

const OUTCOMES = [
  { label: "Clear priorities", Icon: TargetIcon, at: "top-[8%] right-[8%]" },
  { label: "Aligned teams", Icon: UsersThreeIcon, at: "top-[31%] right-[14%]" },
  { label: "Smart execution", Icon: LightningIcon, at: "top-[54%] right-[8%]" },
  { label: "Real progress", Icon: TrendUpIcon, at: "top-[77%] right-[14%]" },
];

export function FlowDiagram() {
  return (
    <div className="relative mt-16 h-[clamp(26rem,44vw,34rem)] w-full overflow-hidden">
      <Image
        src="/images/mountain-1.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      {/* Desaturating the left half is what carries the scattered-to-momentum idea */}
      <div className="absolute inset-y-0 left-0 w-1/2 bg-ground/35 backdrop-grayscale" />
      <div className="absolute inset-0 bg-linear-to-r from-ground via-ground/15 to-ground/20" />
      <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-ground to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-ground to-transparent" />

      <div className="absolute inset-0 hidden lg:block">
        <FlowBranches />

        {SCATTERED.map(({ label, Icon, at }) => (
          <span
            key={label}
            className={`absolute ${at} inline-flex items-center gap-2 rounded-xl border border-border/70 bg-surface/70 px-3 py-2 text-xs text-subtle shadow-sm backdrop-blur-sm`}
          >
            <Icon className="size-4 text-faint" aria-hidden />
            {label}
          </span>
        ))}

        {OUTCOMES.map(({ label, Icon, at }) => (
          <span
            key={label}
            className={`absolute ${at} inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-xs text-ink shadow-md`}
          >
            <Icon className="size-4 text-accent" aria-hidden />
            {label}
          </span>
        ))}
      </div>

      {/* Square so the camera aspect is 1 and the sphere can't clip against the canvas edges */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="aspect-square h-[62%] lg:h-[52%]">
          <Orb />
        </div>
      </div>
    </div>
  );
}
