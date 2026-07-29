import React from 'react';
import JsonLd from './JsonLd';
import { generateBreadcrumbSchema } from './SchemaGenerator';

export function BreadcrumbSchema({ items }) {
  if (!items || items.length === 0) return null;

  const schema = generateBreadcrumbSchema(items);

  return (
    <>
      <JsonLd schema={schema} />
      <nav aria-label="Breadcrumb" className="py-3 px-4 bg-slate-100/80 rounded-lg my-4 text-xs sm:text-sm text-slate-600">
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={index} className="flex items-center gap-2">
                {index > 0 && <span className="text-slate-400">/</span>}
                {isLast ? (
                  <span className="font-semibold text-slate-900 truncate max-w-[200px] sm:max-w-xs">{item.name}</span>
                ) : (
                  <a href={item.url} className="hover:text-blue-600 transition-colors">
                    {item.name}
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

export default BreadcrumbSchema;
