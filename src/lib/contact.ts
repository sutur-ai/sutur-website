// The phone numbers people may call. The footer and every legal page render this list,
// so a number added or removed here changes all of them. US number first.
export const SUPPORT_PHONES = ['+1 519 410 0617', '+961 3 230 063'] as const;

export function telHref(phone: string): string {
  return `tel:${phone.replace(/ /g, '')}`;
}
