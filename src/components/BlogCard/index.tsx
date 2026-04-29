import { Card, Tag, Button } from 'antd';
import { Link } from 'umi';
import moment from 'moment';
import type { BlogPost } from '@/services/blog';

const BlogCard = ({
  post,
}: {
  post: BlogPost;
}) => {
  return (
    <Card
      hoverable
      title={post.title}
      extra={<Link to={`/blog/detail/${post.slug}`}>Xem chi tiết</Link>}
      style={{ marginBottom: 16 }}
    >
      <div style={{ marginBottom: 12, color: 'rgba(0,0,0,0.65)' }}>{post.summary}</div>
      <div style={{ marginBottom: 12 }}>
        {post.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>{moment(post.createdAt).format('DD/MM/YYYY')}</span>
        <Button type="link">
          <Link to={`/blog/detail/${post.slug}`}>Đọc tiếp</Link>
        </Button>
      </div>
    </Card>
  );
};

export default BlogCard;
