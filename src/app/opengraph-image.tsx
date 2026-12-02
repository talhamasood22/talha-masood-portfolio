import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { personalInfo } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

export const alt = `${personalInfo.name}: ${personalInfo.title}, based in ${personalInfo.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadPortraitDataUri(): Promise<string | null> {
  try {
    const file = await readFile(
      path.join(process.cwd(), "public", "images", "profile.jpg")
    );
    return `data:image/jpeg;base64,${file.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const portraitSrc = await loadPortraitDataUri();
  const siteHost = SITE_URL.host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A1015",
          padding: "56px 72px",
          color: "#E8F0F6",
        }}
      >
        {/* Top bar: location + employer pedigree */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#7FB2D1",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 44, height: 2, backgroundColor: "#2F4150" }} />
            <div style={{ display: "flex" }}>{personalInfo.location}</div>
          </div>
          <div style={{ display: "flex", color: "#8698A7", letterSpacing: "0.08em", textTransform: "none", fontSize: 20 }}>
            Proxima Fusion · ex-Mercedes-Benz · M.Sc. Stuttgart
          </div>
        </div>

        {/* Center hero: concise pitch + portrait */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 44,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 780 }}>
            <div
              style={{
                display: "flex",
                fontSize: 80,
                fontWeight: 700,
                letterSpacing: "-0.035em",
                lineHeight: 1,
              }}
            >
              {personalInfo.name}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 34,
                fontWeight: 600,
                color: "#7FB2D1",
                letterSpacing: "-0.01em",
              }}
            >
              {personalInfo.title}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 23,
                lineHeight: 1.4,
                color: "#B3C4D1",
              }}
            >
              4+ years shipping production web &amp; mobile apps, scientific data
              tools, PR preview infrastructure, and evaluated LLM workflows.
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                marginTop: 6,
              }}
            >
              {personalInfo.coreStack.map((tech) => (
                <div
                  key={tech}
                  style={{
                    display: "flex",
                    padding: "6px 14px",
                    borderRadius: 8,
                    border: "1px solid #2F4150",
                    backgroundColor: "#101820",
                    fontSize: 18,
                    color: "#E8F0F6",
                  }}
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>

          {portraitSrc && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={portraitSrc}
              alt={personalInfo.name}
              width={230}
              height={230}
              style={{
                width: 230,
                height: 230,
                borderRadius: 20,
                objectFit: "cover",
                border: "1px solid #2F4150",
              }}
            />
          )}
        </div>

        {/* Bottom impact bar + domain */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 48,
            borderTop: "1px solid #22303A",
            paddingTop: 22,
            fontSize: 20,
            color: "#B3C4D1",
          }}
        >
          {personalInfo.metrics.map((metric) => (
            <div
              key={metric.id}
              style={{ display: "flex", flexDirection: "column", gap: 4 }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 26,
                  color: "#7FB2D1",
                  fontWeight: 700,
                }}
              >
                {metric.value}
              </div>
              <div style={{ display: "flex" }}>{metric.label}</div>
            </div>
          ))}
          <div
            style={{
              display: "flex",
              marginLeft: "auto",
              alignItems: "flex-end",
              fontSize: 22,
              fontWeight: 600,
              color: "#E8F0F6",
            }}
          >
            {siteHost}
          </div>
        </div>
      </div>
    ),
    size
  );
}
