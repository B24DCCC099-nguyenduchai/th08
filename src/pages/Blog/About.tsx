import { useEffect } from 'react';
import { Card, Typography } from 'antd';
import { connect } from 'umi';
import type { Dispatch } from 'umi';
import type { BlogState } from '@/models/blog';

const { Title, Paragraph } = Typography;

const AboutPage = ({ dispatch }: { dispatch: Dispatch; blog: BlogState }) => {
  useEffect(() => {
    dispatch({ type: 'blog/fetchAll' });
  }, [dispatch]);

  return (
    <Card style={{ margin: '24px 0' }}>
      <Title>Giới thiệu Blog</Title>
      <Paragraph>
        Đây là trang Blog cá nhân, nơi lưu lại các bài viết, thẻ và nội dung chi tiết. Dự án sử dụng Umi 3, DVA và Ant Design để quản lý giao diện và trạng thái.
      </Paragraph>
      <Paragraph>
        Trong Admin bạn có thể quản lý bài viết, thêm mới nội dung và cập nhật thẻ. Bài viết được lưu trong localStorage nên khi cài lại trình duyệt sẽ giữ nội dung.
      </Paragraph>
    </Card>
  );
};

export default connect(({ blog }: { blog: BlogState }) => ({ blog }))(AboutPage);
