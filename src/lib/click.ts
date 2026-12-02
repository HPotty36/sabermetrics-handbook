/**
 * 이 탭에서 링크를 따라가는 클릭인지. 새 탭·새 창으로 여는 클릭(⌘·Ctrl·Shift·Alt, 가운데 단추)은 아니다.
 * 그런 클릭에서는 이 탭에 무언가를 적어 두면 안 된다(뒤로의 ‘위로 왔다’ 표시, 고른 언어). 이 탭은 그대로 남기 때문이다.
 */
export const isPlainClick = (e: MouseEvent) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
