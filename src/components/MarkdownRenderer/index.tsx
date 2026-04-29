import { renderMarkdown } from '@/utils/markdown';

const MarkdownRenderer = ({ content }: { content: string }) => {
  return <div className="markdown-renderer" dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }} />;
};

export default MarkdownRenderer;
