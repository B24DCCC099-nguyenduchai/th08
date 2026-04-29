import { Card, Row, Col, Statistic } from 'antd';
import type { BlogPost } from '@/services/blog';

const BlogChart = ({ posts }: { posts: BlogPost[] }) => {
  const totalPosts = posts.length;
  const totalViews = posts.reduce((sum, item) => sum + item.views, 0);
  const topPost = posts.slice().sort((a, b) => b.views - a.views)[0];

  return (
    <Card style={{ marginBottom: 24 }} title="Thống kê blog">
      <Row gutter={16}>
        <Col span={8}>
          <Statistic title="Tổng bài viết" value={totalPosts} />
        </Col>
        <Col span={8}>
          <Statistic title="Tổng lượt xem" value={totalViews} />
        </Col>
        <Col span={8}>
          <Statistic title="Bài xem nhiều nhất" value={topPost?.title || 'Chưa có'} />
        </Col>
      </Row>
    </Card>
  );
};

export default BlogChart;
