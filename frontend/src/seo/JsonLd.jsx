import React from 'react';

export function JsonLd({ schema }) {
  if (!schema) return null;

  const schemaString = typeof schema === 'string' 
    ? schema 
    : JSON.stringify(schema);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: schemaString }}
    />
  );
}

export default JsonLd;
