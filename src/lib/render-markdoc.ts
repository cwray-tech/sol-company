import Markdoc from '@markdoc/markdoc';

type MarkdocPayload = {
  node?: unknown;
};

export function renderMarkdocHtml(payload: MarkdocPayload | string | null | undefined): string {
  if (!payload) return '';
  if (typeof payload === 'string') {
    const ast = Markdoc.parse(payload);
    return Markdoc.renderers.html(Markdoc.transform(ast));
  }
  if (payload.node) {
    return Markdoc.renderers.html(Markdoc.transform(payload.node as never));
  }
  return '';
}
