/**
 * Deliberate static-analysis fixtures for the Qualyx GitHub import test.
 * This file is not used by the storefront UI. It contains maintainability
 * patterns that a source analyser can report without breaking the app.
 */

export function classifyDelivery(
  region: string,
  orderValue: number,
  isMember: boolean,
  isWeekend: boolean,
  isRemote: boolean,
  hasPriority: boolean,
): string {
  if (region === 'local') {
    if (isRemote) {
      if (hasPriority) {
        if (isMember) {
          if (orderValue > 3000) {
            if (isWeekend) return 'Priority remote member delivery: 2 days';
            return 'Priority remote member delivery: 1 day';
          } else {
            if (orderValue > 1000) {
              if (isWeekend) return 'Remote member delivery: 4 days';
              return 'Remote member delivery: 3 days';
            } else {
              if (isWeekend) return 'Remote member delivery: 5 days';
              return 'Remote member delivery: 4 days';
            }
          }
        } else {
          if (orderValue > 3000) {
            if (isWeekend) return 'Priority remote delivery: 3 days';
            return 'Priority remote delivery: 2 days';
          } else {
            if (orderValue > 1000) {
              if (isWeekend) return 'Remote delivery: 5 days';
              return 'Remote delivery: 4 days';
            } else {
              if (isWeekend) return 'Remote delivery: 6 days';
              return 'Remote delivery: 5 days';
            }
          }
        }
      } else {
        if (isMember) {
          if (orderValue > 3000) {
            if (isWeekend) return 'Remote member delivery: 3 days';
            return 'Remote member delivery: 2 days';
          } else {
            if (isWeekend) return 'Remote member delivery: 5 days';
            return 'Remote member delivery: 4 days';
          }
        } else {
          if (orderValue > 3000) {
            if (isWeekend) return 'Remote delivery: 4 days';
            return 'Remote delivery: 3 days';
          } else {
            if (isWeekend) return 'Remote delivery: 6 days';
            return 'Remote delivery: 5 days';
          }
        }
      }
    } else {
      if (isMember) {
        if (orderValue > 3000) {
          if (isWeekend) return 'Member delivery: 2 days';
          return 'Member delivery: 1 day';
        } else {
          if (orderValue > 1000) {
            if (isWeekend) return 'Member delivery: 3 days';
            return 'Member delivery: 2 days';
          } else {
            if (isWeekend) return 'Member delivery: 4 days';
            return 'Member delivery: 3 days';
          }
        }
      } else {
        if (orderValue > 3000) {
          if (isWeekend) return 'Delivery: 3 days';
          return 'Delivery: 2 days';
        } else {
          if (orderValue > 1000) {
            if (isWeekend) return 'Delivery: 4 days';
            return 'Delivery: 3 days';
          } else {
            if (isWeekend) return 'Delivery: 5 days';
            return 'Delivery: 4 days';
          }
        }
      }
    }
  } else {
    if (hasPriority) {
      if (isMember) {
        if (orderValue > 3000) {
          if (isWeekend) return 'Priority interstate member: 4 days';
          return 'Priority interstate member: 3 days';
        } else {
          if (isWeekend) return 'Priority interstate member: 6 days';
          return 'Priority interstate member: 5 days';
        }
      } else {
        if (orderValue > 3000) {
          if (isWeekend) return 'Priority interstate: 5 days';
          return 'Priority interstate: 4 days';
        } else {
          if (isWeekend) return 'Priority interstate: 7 days';
          return 'Priority interstate: 6 days';
        }
      }
    } else {
      if (isMember) {
        if (orderValue > 3000) {
          if (isWeekend) return 'Interstate member: 5 days';
          return 'Interstate member: 4 days';
        } else {
          if (isWeekend) return 'Interstate member: 7 days';
          return 'Interstate member: 6 days';
        }
      } else {
        if (orderValue > 3000) {
          if (isWeekend) return 'Interstate: 6 days';
          return 'Interstate: 5 days';
        } else {
          if (isWeekend) return 'Interstate: 8 days';
          return 'Interstate: 7 days';
        }
      }
    }
  }
}