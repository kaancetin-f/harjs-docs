'use client';

import { LayoutDemoFrame, LayoutShell } from '@/components/demos/react/layout/layout/shell';

export function LayoutCollapsed() {
  return (
    <LayoutDemoFrame>
      <LayoutShell defaultCollapsed siderWidth={260} collapsedWidth={72} />
    </LayoutDemoFrame>
  );
}
