import { ImageResponse } from "next/og";
import { getDictionary } from "@/content";
import { PROFILE } from "@/lib/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Rajashekar Madapathi · product portfolio";

export default async function OgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#faf8f5",
          padding: "72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#b0442a",
            }}
          />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#6f6a5f",
              fontFamily: "monospace",
            }}
          >
            {dict.common.location} · {dict.common.availability}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, color: "#17150f", lineHeight: 1.02 }}>
            {PROFILE.name}
          </div>
          <div
            style={{
              fontSize: 40,
              color: "#b0442a",
              marginTop: 18,
              lineHeight: 1.15,
              maxWidth: 900,
            }}
          >
            {dict.meta.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #d3ccc0",
            paddingTop: 24,
            fontSize: 22,
            color: "#6f6a5f",
            fontFamily: "monospace",
          }}
        >
          <div>{PROFILE.linkedinHandle}</div>
          <div>{PROFILE.email}</div>
        </div>
      </div>
    ),
    size,
  );
}
