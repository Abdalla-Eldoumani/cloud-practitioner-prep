import type { ServiceEntry } from "../../lib/types";

export const iot: ServiceEntry[] = [
  {
    id: "aws-iot-core",
    name: "AWS IoT Core",
    shortName: "IoT Core",
    domain: 3,
    category: "Internet of Things",
    purpose:
      "Connects devices to AWS securely and passes their messages on to applications.",
    whenToUse:
      "Use it for sensors, machines, or vehicles that send data to the cloud and receive commands.",
    reference: {
      label: "What is AWS IoT Core?",
      url: "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "IoT Core",
      "Internet of Things",
      "connected devices",
      "device connectivity",
    ],
    relatedTerms: ["IoT", "devices", "sensors", "connectivity"],
  },
];
