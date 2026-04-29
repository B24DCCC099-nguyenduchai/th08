import { useEffect } from 'react';
import { Card, Typography, Spin, Tag } from 'antd';
import { connect } from 'umi';
import type { Dispatch } from 'umi';
import type { BlogState } from '@/models/blog';
import MarkdownRenderer from '@/components/MarkdownRenderer';

const { Title, Paragraph } = Typography;

const BlogDetail = ({ blog, dispatch, match }: { blog: BlogState; dispatch: Dispatch; match: any }) => {
  const slug = match?.params?.slug;

  useEffect(() => {
    if (slug) {
      dispatch({ type: 'blog/fetchPost', payload: slug });
      dispatch({ type: 'blog/increaseView', payload: slug });
    }
  }, [dispatch, slug]);

  if (!blog.selectedPost) {
    return (
      <Card>
        <Spin />
      </Card>
    );
  }

  return (
    <Card style={{ margin: '24px 0' }}>
      <Title>{blog.selectedPost.title}</Title>
      <Paragraph type="secondary">Lượt xem: {blog.selectedPost.views}</Paragraph>
      <Paragraph>{blog.selectedPost.summary}</Paragraph>
      <div style={{ marginBottom: 16 }}>
        {blog.selectedPost.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <MarkdownRenderer content={blog.selectedPost.content} />
    </Card>
  );
};

export default connect(({ blog }: { blog: BlogState }) => ({ blog }))(BlogDetail);
