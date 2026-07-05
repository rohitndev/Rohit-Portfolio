import { Fragment } from 'react';
import { site } from '@/data/site';

/**
 * Professional roles separated by an emphasised blue middle-dot.
 * Each role and separator is a discrete element. A non-breaking space (&nbsp;)
 * glues the dot to the preceding role so a separator never starts a wrapped line
 * alone, while the roles themselves still wrap cleanly. The role text inherits
 * its (dark) colour from the parent; only the dot uses the primary blue token.
 */
export function RoleList({ className }: { className?: string }) {
  return (
    <span className={className}>
      {site.roles.map((role, i) => (
        <Fragment key={role}>
          {role}
          {i < site.roles.length - 1 && (
            <>
              &nbsp;
              <span aria-hidden className="px-0.5 text-[1.25em] font-bold text-accent">·</span>{' '}
            </>
          )}
        </Fragment>
      ))}
    </span>
  );
}
