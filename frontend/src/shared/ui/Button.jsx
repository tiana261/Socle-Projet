import React from 'react';

export default function Button({ as: Component = 'button', children, ...props }) {
  return <Component {...props}>{children}</Component>;
}
