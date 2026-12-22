import type { ServiceEntry } from "../../lib/types";

// The exam guide still says AppStream 2.0, which AWS now calls WorkSpaces Applications. The
// exam's name comes first and the new one is mentioned beside it.
export const endUserComputing: ServiceEntry[] = [
  {
    id: "amazon-appstream-2-0",
    name: "Amazon AppStream 2.0",
    shortName: "AppStream 2.0",
    domain: 3,
    category: "End User Computing",
    purpose:
      "Streams a desktop application to a web browser. AWS has renamed it Amazon WorkSpaces Applications, but the CLF-C02 exam guide still lists it as Amazon AppStream 2.0.",
    whenToUse:
      "Use it when people need one program and you do not want to install it on every device.",
    reference: {
      label: "What Is Amazon WorkSpaces Applications? (formerly Amazon AppStream 2.0)",
      url: "https://docs.aws.amazon.com/appstream2/latest/developerguide/what-is-appstream.html",
    },
    lastVerified: "2026-12-22",
    aliases: [
      "AppStream",
      "AppStream 2.0",
      "Amazon WorkSpaces Applications",
      "WorkSpaces Applications",
      "application streaming",
      "stream applications",
    ],
    relatedTerms: ["application streaming", "desktop apps", "browser", "hosted apps"],
  },
  {
    id: "amazon-workspaces",
    name: "Amazon WorkSpaces",
    shortName: "WorkSpaces",
    domain: 3,
    category: "End User Computing",
    purpose: "Virtual desktops in the cloud, one for each person.",
    whenToUse:
      "Use it to give people a full desktop they can open from many devices.",
    reference: {
      label: "What is Amazon WorkSpaces?",
      url: "https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces.html",
    },
    lastVerified: "2026-12-22",
    aliases: [
      "WorkSpaces",
      "virtual desktop",
      "desktop as a service",
      "DaaS",
    ],
    relatedTerms: ["virtual desktop", "DaaS", "cloud desktop", "remote desktop"],
  },
  {
    id: "amazon-workspaces-secure-browser",
    name: "Amazon WorkSpaces Secure Browser",
    shortName: "WorkSpaces Secure Browser",
    domain: 3,
    category: "End User Computing",
    purpose:
      "A browser that runs on AWS, for internal websites and online applications.",
    whenToUse:
      "Use it when people only need a browser and no data should stay on their device. It closed to new customers on October 29, 2026 but is still on the exam's in-scope list.",
    reference: {
      label: "What is Amazon WorkSpaces Secure Browser?",
      url: "https://docs.aws.amazon.com/workspaces-web/latest/adminguide/what-is-workspaces-secure-browser.html",
    },
    lastVerified: "2026-12-22",
    aliases: [
      "WorkSpaces Secure Browser",
      "Amazon WorkSpaces Web",
      "WorkSpaces Web",
      "secure browser",
      "managed browser",
      "browser isolation",
    ],
    relatedTerms: ["secure browser", "web access", "SaaS access", "isolation"],
  },
];
