"use client";

import {
  ArrowLeftIcon,
  CheckTickCircleSolidIcon,
  ClockSolidIcon,
  MapPinIcon,
  MultipleCrossCancelCircleSolidIcon,
  PencilEditIcon,
  PhoneIcon,
} from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import { Stage } from "@/stageshow/kit/stage";
import type { Act } from "@/stageshow/kit/act";
import { Phone } from "@/stageshow/kit/phone";
import { Bar } from "@/stageshow/kit/window";
import { Avatar } from "@/stageshow/kit/parts/Avatar";
import { Meter } from "@/stageshow/kit/parts/Meter";
import { Count } from "@/stageshow/kit/motion/Count";
import { Expand } from "@/stageshow/kit/motion/Expand";
import { Roll } from "@/stageshow/kit/motion/Roll";
import { States } from "@/stageshow/kit/motion/States";
import "./docto-demo.css";

// The DOCTO doctor app as a hero demo, built with the Stageshow kit (src/stageshow/kit, from the
// stageshow skill in .claude/skills). Android frame, as on the real DOCTO screens, in DOCTO's own
// colour system (primary blue #3F51B5, the alert greens, yellows, and reds, grey #212121 / #9E9E9E).
//
// Story, a flow in one app (about 11s, looping):
//   1. Today's appointments, three patients, 3 of 8 seen (context).
//   2. The doctor taps complete on Shyam Kumar's 10:00 visit: the row settles as Completed and the
//      count rolls to 4 of 8 (action, result).
//   3. A tap on Satya Singh opens the row into Patient information: appointments as colour-coded
//      cards and prescriptions by date (payoff, held).
//   4. Back folds the screen into its row. While the screen covers the list, the first visit is reset
//      unseen, so the loop starts again from the same picture.
//
// Real strings: the greeting, the count, the section title, the three names and their status, and on
// the patient screen its title, the three appointment states, and the prescription dates. Everything
// else is a bar. Names and dates are the sample data on the real DOCTO screens.

type S = { done: boolean; open: boolean };
const START: S = { done: false, open: false };

// Screen points (the Android screen is 412 wide). The list rows and the patient block share one height,
// so the second row and the patient screen's header are the same element.
const ROW = { top: 300, h: 76 };
const NAV = 112; // status bar + the patient screen's top bar
const REST = { wide: { x: 410, y: 420 }, compact: { x: 300, y: 400 } };

const ROWS = [
  { name: "Shyam Kumar", time: "10:00 am" },
  { name: "Satya Singh", time: "10:30 am" },
  { name: "Shilpi Mehta", time: "11:00 am" },
];
const PICK = 1;

const APPOINTMENTS = [
  { tone: "yellow", icon: ClockSolidIcon, label: "Upcoming" },
  { tone: "red", icon: MultipleCrossCancelCircleSolidIcon, label: "Missed" },
  { tone: "green", icon: CheckTickCircleSolidIcon, label: "Completed" },
] as const;
const PRESCRIPTIONS = ["04 Jun 2022", "04 Apr 2022", "04 Mar 2022"];

const script = async (a: Act<S>) => {
  await a.wait(1200);
  a.mark("complete");
  await a.click("check");
  a.put({ done: true });
  await a.wait(1700);
  a.mark("open");
  await a.click("row");
  a.put({ open: true });
  await a.wait(2800);
  // Hidden behind the patient screen: the first visit goes back to upcoming, unseen.
  await a.snap({ done: false });
  a.mark("back");
  await a.click("back");
  a.put({ open: false });
  await a.wait(900);
  await a.move(a.layout === "compact" ? REST.compact : REST.wide);
  await a.wait(300);
};

function Actions({ done, target }: { done?: boolean; target?: boolean }) {
  return (
    <span className="dd-actions" data-done={done || undefined}>
      <span className="dd-action dd-action--green" data-target={target ? "check" : undefined}>
        <PikaIcon icon={CheckTickCircleSolidIcon} size={22} />
      </span>
      <span className="dd-action dd-action--yellow dd-action--quiet">
        <PikaIcon icon={ClockSolidIcon} size={22} />
      </span>
      <span className="dd-action dd-action--red dd-action--quiet">
        <PikaIcon icon={MultipleCrossCancelCircleSolidIcon} size={22} />
      </span>
    </span>
  );
}

export function DoctoDemo({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className="h-full w-full">
      <Stage<S>
        width={480}
        height={480}
        compact={{ below: 470, width: 358, height: 440 }}
        initial={START}
        poster={{ done: true, open: false }}
        script={script}
        cursor={{ at: REST, style: "touch" }}
        className="docto"
      >
        {(s, rect, layout) => {
          const seen = s.done ? 4 : 3;
          return (
            <Phone width={layout === "compact" ? 304 : 360} frame="android" time="9:30" className="dd-phone" data-open={s.open || undefined}>
              <div className="dd-list" data-back={s.open || undefined}>
                <div className="dd-greet">Good morning, Rohit</div>

                <div className="dd-summary">
                  <span className="dd-summary__label">Today’s appointments</span>
                  <span className="dd-summary__count">
                    <Count value={seen} className="dd-summary__seen" />
                    <span className="dd-summary__of">of 8 seen</span>
                  </span>
                  <Meter value={seen / 8} className="dd-meter" />
                </div>

                <div className="dd-section" style={{ top: ROW.top - 40 }}>
                  <span className="dd-section__title">Today’s appointment</span>
                  <span className="dd-section__link">View all</span>
                </div>

                {ROWS.map((row, i) =>
                  i === PICK ? (
                    <span key={row.name} className="dd-slot" data-target="row" style={{ top: ROW.top + i * ROW.h }} />
                  ) : (
                    <div key={row.name} className="dd-row" data-done={(i === 0 && s.done) || undefined} style={{ top: ROW.top + i * ROW.h }}>
                      <Avatar name={row.name} size={44} />
                      <span className="dd-row__text">
                        <span className="dd-row__name">{row.name}</span>
                        <span className="dd-row__sub">
                          {/* One string: Roll eases only the changed word and carries the time with it. */}
                          <Roll>{`${i === 0 && s.done ? "Completed" : "Upcoming"} · ${row.time}`}</Roll>
                        </span>
                      </span>
                      <Actions done={i === 0 && s.done} target={i === 0} />
                    </div>
                  ),
                )}
                <div className="dd-row dd-row--filler" style={{ top: ROW.top + ROWS.length * ROW.h }}>
                  <Avatar size={44} plain />
                  <span className="dd-row__text">
                    <Bar w={108} h={9} r={4} tone={3} />
                    <Bar w={74} h={7} r={3} tone={2} />
                  </span>
                </div>
              </div>

              {/* The second row and the patient screen are one element: closed, the screen is clipped
                  to the row and slid up so only its patient block (the row's face) shows. */}
              <div className="dd-layer">
                <Expand className="dd-detail" open={s.open} from={rect("row")} radius={0} duration={600}>
                  <div className="dd-detail__inner" style={{ transform: `translateY(${s.open ? 0 : -NAV}px)` }}>
                    <div className="dd-nav">
                      <span className="dd-back" data-target="back">
                        <PikaIcon icon={ArrowLeftIcon} size={22} />
                      </span>
                      <span className="dd-nav__title">Patient information</span>
                    </div>

                    <div className="dd-row dd-row--patient" style={{ position: "relative", top: 0 }}>
                      <Avatar name={ROWS[PICK].name} size={44} />
                      <span className="dd-row__text">
                        <span className="dd-row__name">{ROWS[PICK].name}</span>
                        <span className="dd-row__sub">
                          <Roll>{`${s.open ? "28 years" : "Upcoming"} · ${ROWS[PICK].time}`}</Roll>
                        </span>
                      </span>
                      <States
                        value={s.open ? "open" : "row"}
                        align="end"
                        states={{
                          row: <Actions />,
                          open: (
                            <span className="dd-edit">
                              <PikaIcon icon={PencilEditIcon} size={22} />
                            </span>
                          ),
                        }}
                      />
                    </div>

                    <div className="dd-contact">
                      <span className="dd-contact__line">
                        <PikaIcon icon={MapPinIcon} size={18} />
                        <Bar w={220} h={8} r={4} tone={2} />
                      </span>
                      <span className="dd-contact__line">
                        <PikaIcon icon={PhoneIcon} size={18} />
                        <Bar w={120} h={8} r={4} tone={2} />
                      </span>
                    </div>

                    <div className="dd-block">
                      <div className="dd-section dd-section--static">
                        <span className="dd-section__title">Appointments</span>
                        <span className="dd-section__link">View all</span>
                      </div>
                      <div className="dd-cards">
                        {APPOINTMENTS.map((ap) => (
                          <span key={ap.label} className={`dd-appt dd-appt--${ap.tone}`}>
                            <PikaIcon icon={ap.icon} size={22} className="dd-appt__icon" />
                            <span className="dd-appt__time">12:30 pm</span>
                            <span className="dd-appt__label">{ap.label}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="dd-block">
                      <div className="dd-section dd-section--static">
                        <span className="dd-section__title">Prescriptions</span>
                        <span className="dd-section__link">View all</span>
                      </div>
                      <div className="dd-cards">
                        {PRESCRIPTIONS.map((date) => (
                          <span key={date} className="dd-rx">
                            <span className="dd-rx__paper">
                              <Bar w={44} h={5} r={2} tone={2} />
                              <Bar w={60} h={5} r={2} tone={2} />
                              <Bar w={36} h={5} r={2} tone={2} />
                            </span>
                            <span className="dd-rx__date">{date}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Expand>
              </div>
            </Phone>
          );
        }}
      </Stage>
    </div>
  );
}
