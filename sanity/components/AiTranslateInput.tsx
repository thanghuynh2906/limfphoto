"use client";

import { useCallback, useState } from "react";
import { set, unset, useFormValue, type StringInputProps } from "sanity";

type AiTranslateProps = StringInputProps & {
  sourceField?: string;
  multiline?: boolean;
  rows?: number;
};

export default function AiTranslateInput(props: AiTranslateProps) {
  const {
    value = "",
    onChange,
    elementProps,
    schemaType,
    renderDefault,
    sourceField = "title",
  } = props;

  const parentDoc = useFormValue([]) as Record<string, unknown> | undefined;
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  const pathSegments = props.path || [];
  const parentPath = pathSegments.slice(0, -1);

  const resolveSourceText = useCallback((): string => {
    if (!parentDoc) return "";

    if (parentPath.length === 0) {
      const val = parentDoc[sourceField];
      return typeof val === "string" ? val.trim() : "";
    }

    let cursor: unknown = parentDoc;
    for (const seg of parentPath) {
      if (!cursor || typeof cursor !== "object") return "";
      if (typeof seg === "string") {
        cursor = (cursor as Record<string, unknown>)[seg];
      } else if (typeof seg === "object" && "_key" in seg && Array.isArray(cursor)) {
        cursor = cursor.find(
          (item) => item && typeof item === "object" && (item as { _key?: string })._key === seg._key
        );
      }
    }

    if (cursor && typeof cursor === "object") {
      const val = (cursor as Record<string, unknown>)[sourceField];
      if (typeof val === "string" && val.trim()) return val.trim();
    }

    const fallback = parentDoc[sourceField];
    return typeof fallback === "string" ? fallback.trim() : "";
  }, [parentDoc, parentPath, sourceField]);

  const handleTranslate = async () => {
    const sourceText = resolveSourceText();
    if (!sourceText) {
      setNote(`Chưa có nội dung ở ô Tiếng Việt (${sourceField}).`);
      return;
    }

    setLoading(true);
    setNote(null);
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: sourceText, context: schemaType.name }),
      });
      const data = (await res.json()) as { ok?: boolean; translatedText?: string };
      if (res.ok && data.ok && data.translatedText) {
        onChange(set(data.translatedText));
        setNote("Đã dịch xong từ Tiếng Việt.");
      } else {
        setNote("Không dịch được lúc này. Kiểm tra GEMINI_API_KEY hoặc thử lại.");
      }
    } catch {
      setNote("Lỗi kết nối khi gọi AI dịch.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
          flexWrap: "wrap",
          fontSize: "12px",
        }}
      >
        <span style={{ opacity: 0.75 }}>
          Nguồn: <strong>{sourceField}</strong> (VI → EN)
        </span>
        <div style={{ display: "flex", gap: "6px" }}>
          <button
            type="button"
            disabled={loading || elementProps.readOnly}
            onClick={handleTranslate}
            style={{
              padding: "4px 10px",
              borderRadius: "4px",
              border: "1px solid rgba(184, 107, 67, 0.55)",
              backgroundColor: "rgba(184, 107, 67, 0.12)",
              color: "inherit",
              fontSize: "12px",
              fontWeight: 500,
              cursor: loading ? "wait" : "pointer",
            }}
          >
            {loading ? "Đang dịch AI..." : "Dịch VI → EN (AI)"}
          </button>
          {value ? (
            <button
              type="button"
              disabled={loading || elementProps.readOnly}
              onClick={() => {
                onChange(unset());
                setNote(null);
              }}
              style={{
                padding: "4px 8px",
                borderRadius: "4px",
                border: "1px solid rgba(220, 38, 38, 0.35)",
                backgroundColor: "transparent",
                color: "#dc2626",
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              Xóa
            </button>
          ) : null}
        </div>
      </div>

      {renderDefault(props)}

      {note ? <div style={{ fontSize: "12px", opacity: 0.75 }}>{note}</div> : null}
    </div>
  );
}