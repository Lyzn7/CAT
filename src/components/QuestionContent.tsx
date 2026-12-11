type ContentPart =
  | { type: "text"; lines: string[] }
  | { type: "table"; rows: string[][] };

const CELL_PATTERN = /^(?:[A-Z]{1,3}|[+-]?\d+(?:[.,]\d+)?(?:\/\d+)?|[A-Z]{1,2}\/\d+)$/;

function splitQuestion(text: string): ContentPart[] {
  const lines = text.split(/\r?\n/);
  const parts: ContentPart[] = [];
  let textLines: string[] = [];
  let tableRows: string[][] = [];

  function flushText() {
    if (textLines.length) parts.push({ type: "text", lines: textLines });
    textLines = [];
  }

  function flushTable() {
    if (tableRows.length >= 2) {
      flushText();
      parts.push({ type: "table", rows: tableRows });
    } else {
      textLines.push(...tableRows.map((row) => row.join(" ")));
    }
    tableRows = [];
  }

  for (const line of lines) {
    const cells = line.trim().split(/\s+/).filter(Boolean);
    const isRow = cells.length >= 2 && cells.length <= 7 && cells.every((cell) => CELL_PATTERN.test(cell));

    if (isRow) {
      tableRows.push(cells);
    } else {
      flushTable();
      textLines.push(line);
    }
  }

  flushTable();
  flushText();
  return parts;
}

export function QuestionContent({ text }: { text: string }) {
  return (
    <div className="space-y-3">
      {splitQuestion(text).map((part, index) =>
        part.type === "text" ? (
          <p key={index} className="whitespace-pre-wrap">
            {part.lines.join("\n")}
          </p>
        ) : (
          <div key={index} className="overflow-x-auto">
            <table className="min-w-max border-collapse text-sm">
              <tbody>
                {part.rows.map((row, rowIndex) => {
                  const isHeader = row.every((cell) => /^[A-Z]{1,3}$/.test(cell));
                  const Cell = isHeader ? "th" : "td";
                  return (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <Cell
                          key={cellIndex}
                          className={`border border-zinc-300 px-4 py-2 text-center ${
                            isHeader ? "bg-zinc-100 font-semibold" : "bg-white"
                          }`}
                        >
                          {cell}
                        </Cell>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
}
