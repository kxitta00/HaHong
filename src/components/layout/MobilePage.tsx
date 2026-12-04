import type { ReactNode } from "react";

export type MobilePageProps = {
  children: ReactNode;
  top?: ReactNode;
};

export function MobilePage({ children, top }: MobilePageProps) {
  return (
    <div className="flex min-h-dvh w-full flex-col bg-background">
      <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col">
        {top ? (
          <div className="flex flex-col rounded-b-[28px] bg-surface px-5 pb-7 pt-8">
            {top}
          </div>
        ) : null}

        <div
          className={
            top
              ? "flex flex-1 flex-col gap-5 px-5 py-6"
              : "flex flex-1 flex-col gap-4 px-5 py-5"
          }
        >
          {children}
        </div>
      </div>
    </div>
  );
}
