// @instruction Demonstrates the Template Method pattern defining a fixed algorithm with overridable steps.
// @related src/patterns/index.ts

abstract class DataExporter {
  export(): string[] {
    return [this.connect(), this.prepare(), this.write(), this.close()];
  }

  protected abstract connect(): string;

  protected prepare(): string {
    return "Prepare data";
  }

  protected abstract write(): string;

  protected close(): string {
    return "Close resources";
  }
}

class CSVExporter extends DataExporter {
  protected connect(): string {
    return "CSV connect";
  }

  protected write(): string {
    return "CSV write rows";
  }
}

class JSONExporter extends DataExporter {
  protected connect(): string {
    return "JSON connect";
  }

  protected write(): string {
    return "JSON write documents";
  }
}

export const demoTemplateMethod = (format: "csv" | "json" = "csv"): string[] => {
  const exporter: DataExporter = format === "csv" ? new CSVExporter() : new JSONExporter();
  return exporter.export();
};
