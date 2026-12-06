const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Light inline markup for copy in data files:
 * `==phrase==` becomes a highlighted block, `*word*` the italic serif.
 */
export function richText(text: string): string {
  return escape(text)
    .replace(/==(.+?)==/g, '<mark class="hl">$1</mark>')
    .replace(/\*(.+?)\*/g, '<em class="serif">$1</em>');
}
