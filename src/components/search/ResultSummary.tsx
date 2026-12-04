export type ResultSummaryProps = {
  count: number;
};

export function ResultSummary({ count }: ResultSummaryProps) {
  return (
    <p className="text-base text-muted-foreground">
      พบ {count} ห้อง · แตะห้องที่ต้องการ
    </p>
  );
}
