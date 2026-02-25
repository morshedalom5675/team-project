import React from "react";

interface TitleProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

const Title: React.FC<TitleProps> = ({ title, subtitle, action }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
        {subtitle && (
          <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
        )}
      </div>

      {action && <div>{action}</div>}
    </div>
  );
};

export default Title;