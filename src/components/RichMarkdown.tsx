import React from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';

/**
 * Render Markdown nội dung sản phẩm thành HTML thật:
 * - remark-gfm: bảng GFM (| cột |), gạch ngang, task list, autolink.
 *   Thiếu plugin này, react-markdown in nguyên văn dấu "|" ra trang.
 * - rehype-raw: bảng HTML nhúng sẵn trong bài được render thay vì bị escape.
 * - rehype-sanitize: vẫn chặn script/event handler trong HTML nhúng,
 *   chỉ nới thêm thuộc tính bảng an toàn (colspan/rowspan/align/scope).
 */
const schema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    table: [...(defaultSchema.attributes?.table ?? []), 'align'],
    thead: [...(defaultSchema.attributes?.thead ?? []), 'align'],
    tbody: [...(defaultSchema.attributes?.tbody ?? []), 'align'],
    tr: [...(defaultSchema.attributes?.tr ?? []), 'align'],
    th: [...(defaultSchema.attributes?.th ?? []), 'align', 'colSpan', 'rowSpan', 'scope'],
    td: [...(defaultSchema.attributes?.td ?? []), 'align', 'colSpan', 'rowSpan'],
  },
};

const RichMarkdown: React.FC<{ children: string }> = ({ children }) => (
  <Markdown
    remarkPlugins={[remarkGfm]}
    rehypePlugins={[rehypeRaw, [rehypeSanitize, schema]]}
    components={{
      // Bảng rộng cuộn ngang trong khung riêng, không đẩy vỡ layout mobile.
      table: ({ node: _node, ...props }) => (
        <div className="md-table-wrap" tabIndex={0} role="region" aria-label="Bảng dữ liệu, cuộn ngang để xem thêm">
          <table {...props} />
        </div>
      ),
      a: ({ node: _node, href, ...props }) => (
        <a
          href={href}
          {...(href && /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
          {...props}
        />
      ),
    }}
  >
    {children}
  </Markdown>
);

export default RichMarkdown;
