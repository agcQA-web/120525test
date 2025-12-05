import React from "react";

export interface TestProps {
  header1Text?: string;
  header2Text?: string;
  header3Text?: string;
}

export const Test: React.FC<TestProps> = ({
  header1Text = "Header 1",
  header2Text = "Header 2",
  header3Text = "Header 3",
}) => {
  return (
    <div>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        {header1Text}
      </h1>
      <h2 className="text-3xl font-semibold tracking-tight h-[40px] text-black">
        {header2Text}
      </h2>
      <h3 className="text-2xl font-semibold tracking-tight h-[40px] text-black">
        {header3Text}
      </h3>
    </div>
  );
};
