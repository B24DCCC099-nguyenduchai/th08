import { useEffect, useMemo, useState } from 'react';
import { Card, Col, Row, Typography, Spin } from 'antd';
import { connect, Link } from 'umi';
import type { Dispatch } from 'umi';
import type { BlogState } from '@/models/blog';
import BlogToolbar from '@/components/BlogToolbar';
import BlogCard from '@/components/BlogCard';
import BlogChart from '@/components/BlogChart';

const { Title, Paragraph } = Typography;

const BlogHome = ({ blog, dispatch }: { blog: BlogState; dispatch: Dispatch }) => {
  const [keyword, setKeyword] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  useEffect(() => {
    dispatch({ type: 'blog/fetchAll' });
  }, [dispatch]);

  const posts = useMemo(() => {
    return blog.posts.filter((post) => {
      const matchTag = selectedTag ? post.tags.includes(selectedTag) : true;
      const matchKeyword = keyword ? post.title.toLowerCase().includes(keyword.toLowerCase()) : true;
      return matchTag && matchKeyword;
    });
  }, [blog.posts, keyword, selectedTag]);

  return (
    <div>
      <Row gutter={[24, 24]}>
        <Col span={18}>
          <Card>
            <Title level={3}>Blog cá nhân</Title>
            <Paragraph>
              Danh sách bài viết cá nhân với tìm kiếm, bộ lọc thẻ và trang quản trị.
            </Paragraph>
            <BlogToolbar
              tags={blog.tags}
              selectedTag={selectedTag}
              keyword={keyword}
              onSearch={(value) => setKeyword(value)}
              onTagChange={(tag) => setSelectedTag(tag)}
              onClear={() => {
                setKeyword('');
                setSelectedTag('');
              }}
            />
            {blog.loading ? (
              <div style={{ textAlign: 'center', padding: 48 }}>
                <Spin />
              </div>
            ) : (
              posts.map((post) => <BlogCard key={post._id} post={post} />)
            )}
          </Card>
        </Col>
        <Col span={6}>
          <BlogChart posts={blog.posts} />
          <Card title="Chức năng nhanh">
            <ul>
              <li>
                <Link to="/blog/about">Giới thiệu Blog</Link>
              </li>
              <li>
                <Link to="/blog/admin/posts">Quản lý bài viết</Link>
              </li>
              <li>
                <Link to="/blog/admin/tags">Quản lý thẻ</Link>
              </li>
            </ul>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default connect(({ blog }: { blog: BlogState }) => ({ blog }))(BlogHome);
